#!/usr/bin/env python3
"""Semantic auto-image fetcher for the travel app (Unsplash / Pexels / official og:image).

For every timeline event that has no manual image (or, with --refresh, whose image is an
auto-generated one under img/auto/):

  1. If the event has an official website (data.js `website.url`, or `ogUrl` in
     scripts/image_hints.json) -> use that page's `og:image` (high-res representative image).
  2. Otherwise search Unsplash with precise scene queries (scripts/image_hints.json, falling back
     to keyword rules), score every result against prefer/avoid words, and pick the best match.
  3. Smart-crop (Pillow) to the card photo frame ratio (16:9 -> 1200x675, same as
     `.mob-photo` / `.insp-photo` in index.html) and compress to optimized JPEG in img/auto/.

Usage:
  python scripts/fetch_images.py --dry-run
  python scripts/fetch_images.py --write-data               # only events without images
  python scripts/fetch_images.py --refresh --write-data     # redo existing auto images
  python scripts/fetch_images.py --query "tokyo night street" --name ikebukuro

Environment (.env in project root): UNSPLASH_ACCESS_KEY, PEXELS_API_KEY
"""

from __future__ import annotations

import argparse
import io
import json
import os
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

try:
    sys.stdout.reconfigure(encoding="utf-8")  # type: ignore[attr-defined]
except Exception:
    pass

ROOT = Path(__file__).resolve().parent.parent
DATA_JS = ROOT / "data.js"
AUTO_DIR = ROOT / "img" / "auto"
MANIFEST_PATH = AUTO_DIR / "manifest.json"
HINTS_PATH = Path(__file__).resolve().parent / "image_hints.json"
ENV_PATH = ROOT / ".env"

# Card photo frame is aspect-ratio:16/9 (see .mob-photo / .insp-photo in index.html)
TARGET_W, TARGET_H = 1200, 675
JPEG_QUALITY = 82
UA = "Mozilla/5.0 (compatible; ny2027-image-fetcher/2.0)"

KEYWORD_MAP = {
    "滑雪": "ski resort snow mountain japan",
    "斑尾": "madarao ski resort snow japan",
    "東京": "tokyo city skyline winter",
    "池袋": "ikebukuro tokyo street",
    "銀座": "ginza tokyo evening",
    "新宿": "shinjuku tokyo street",
    "成田": "narita airport japan",
    "新幹線": "japanese shinkansen bullet train",
    "高鐵": "high speed train taiwan",
    "機場": "airport terminal departure",
    "飯店": "modern hotel room japan",
    "壽司": "japanese sushi omakase",
    "燒肉": "japanese yakiniku grill beef",
    "火鍋": "taiwanese hotpot dining",
    "牙醫": "modern dental clinic interior",
    "診所": "medical clinic interior",
    "北埔": "taiwan old street village",
    "家族": "family dinner warm table",
    "好市多": "costco wholesale sign",
    "costco": "costco wholesale sign",
    "新竹老爺": "afternoon tea cake pastries tea set close up",
    "下午茶": "afternoon tea cake pastries tea set close up",
}
TYPE_QUERY = {
    "flight": "airplane travel sky",
    "transfer": "train station japan",
    "stay": "cozy hotel room",
    "dining": "japanese restaurant food",
    "ski": "skiing powder snow japan",
    "family": "family gathering dinner",
    "medical": "modern clinic interior",
    "civic": "government office service counter",
}


# --------------------------------------------------------------------------- helpers
def load_dotenv(path: Path) -> None:
    if not path.exists():
        return
    for raw in path.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        k, v = k.strip(), v.strip().strip('"').strip("'")
        if k and k not in os.environ:
            os.environ[k] = v


def load_hints() -> dict:
    if HINTS_PATH.exists():
        return json.loads(HINTS_PATH.read_text(encoding="utf-8"))
    return {}


def slugify(text: str) -> str:
    return (re.sub(r"[^a-zA-Z0-9_-]+", "-", text.lower()).strip("-")[:48]) or "auto-image"


def http_get(url: str, headers: dict[str, str] | None = None, timeout: int = 25) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA, **(headers or {})})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()


def fetch_json(url: str, headers: dict[str, str]) -> dict:
    return json.loads(http_get(url, headers).decode("utf-8"))


# --------------------------------------------------------------------------- og:image
def fetch_og_image(page_url: str) -> tuple[bytes, dict] | None:
    try:
        html = http_get(page_url, {"Accept": "text/html"}).decode("utf-8", errors="ignore")
    except Exception as exc:  # network / TLS / 4xx
        print(f"    og:image page fetch failed ({exc.__class__.__name__}): {page_url}")
        return None
    m = (
        re.search(r'<meta[^>]+property=["\']og:image(?::secure_url)?["\'][^>]+content=["\']([^"\']+)["\']', html, re.I)
        or re.search(r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:image["\']', html, re.I)
        or re.search(r'<meta[^>]+name=["\']twitter:image["\'][^>]+content=["\']([^"\']+)["\']', html, re.I)
    )
    if not m:
        return None
    img_url = urllib.parse.urljoin(page_url, m.group(1).replace("&amp;", "&"))
    try:
        raw = http_get(img_url, {"Referer": page_url})
    except Exception as exc:
        print(f"    og:image download failed ({exc.__class__.__name__}): {img_url}")
        return None
    return raw, {"source": "og:image", "link": page_url, "image": img_url}


# --------------------------------------------------------------------------- Unsplash
def score_photo(hit: dict, prefer: list[str], avoid: list[str]) -> int:
    text = " ".join(
        [
            str(hit.get("description") or ""),
            str(hit.get("alt_description") or ""),
            " ".join(t.get("title", "") for t in (hit.get("tags") or [])),
        ]
    ).lower()
    score = sum(2 for w in prefer if w.lower() in text)
    score -= sum(4 for w in avoid if w.lower() in text)
    # prefer landscape photos (the frame is 16:9)
    if hit.get("width", 0) >= hit.get("height", 1):
        score += 1
    return score


def search_unsplash(query: str, key: str, prefer: list[str], avoid: list[str]) -> tuple[dict, int] | None:
    params = urllib.parse.urlencode({"query": query, "per_page": 15, "orientation": "landscape", "content_filter": "high"})
    data = fetch_json(f"https://api.unsplash.com/search/photos?{params}", {"Authorization": f"Client-ID {key}", "Accept-Version": "v1"})
    results = data.get("results") or []
    if not results:
        return None
    ranked = sorted(((score_photo(h, prefer, avoid), h) for h in results), key=lambda x: -x[0])
    best_score, best = ranked[0]
    return best, best_score


def download_unsplash(hit: dict, key: str) -> tuple[bytes, dict]:
    raw_url = hit["urls"]["raw"]
    sep = "&" if "?" in raw_url else "?"
    raw = http_get(f"{raw_url}{sep}w=1800&q=85&fm=jpg&fit=max")
    try:  # Unsplash API guideline: register the download
        loc = hit.get("links", {}).get("download_location")
        if loc:
            http_get(loc, {"Authorization": f"Client-ID {key}"})
    except Exception:
        pass
    meta = {
        "source": "unsplash",
        "author": hit.get("user", {}).get("name", ""),
        "link": hit.get("links", {}).get("html", ""),
        "description": hit.get("alt_description") or hit.get("description") or "",
    }
    return raw, meta


def search_pexels(query: str, key: str) -> tuple[bytes, dict] | None:
    params = urllib.parse.urlencode({"query": query, "per_page": 1, "orientation": "landscape"})
    data = fetch_json(f"https://api.pexels.com/v1/search?{params}", {"Authorization": key})
    photos = data.get("photos") or []
    if not photos:
        return None
    hit = photos[0]
    url = hit.get("src", {}).get("large2x") or hit.get("src", {}).get("large")
    if not url:
        return None
    return http_get(url), {"source": "pexels", "author": hit.get("photographer", ""), "link": hit.get("url", "")}


# --------------------------------------------------------------------------- Pillow crop
def smart_crop_save(raw: bytes, out_path: Path) -> str:
    """Cover-resize to TARGET_W x TARGET_H, choosing the crop window with the most detail
    (edge energy) along the overflow axis so the subject stays inside the 16:9 frame."""
    try:
        from PIL import Image, ImageFilter, ImageOps  # type: ignore
    except ImportError:
        out_path.write_bytes(raw)
        return "Pillow not installed - saved uncropped (pip install pillow)"

    img = ImageOps.exif_transpose(Image.open(io.BytesIO(raw))).convert("RGB")
    tw, th = TARGET_W, TARGET_H
    scale = max(tw / img.width, th / img.height)
    nw, nh = max(tw, round(img.width * scale)), max(th, round(img.height * scale))
    img = img.resize((nw, nh), Image.Resampling.LANCZOS)

    left, top = (nw - tw) // 2, (nh - th) // 2
    if nh > th or nw > tw:
        edges = img.convert("L").filter(ImageFilter.FIND_EDGES).resize((max(1, nw // 8), max(1, nh // 8)))
        px = edges.load()
        ew, eh = edges.size
        if nh > th:  # slide window vertically
            win = max(1, round(th / 8))
            rows = [sum(px[x, y] for x in range(ew)) for y in range(eh)]
            best_y, best = 0, -1
            for y in range(0, max(1, eh - win + 1)):
                s = sum(rows[y : y + win])
                s += 0 if True else 0
                if s > best:
                    best, best_y = s, y
            # blend with center so we never hug an edge unnecessarily
            top = round((best_y * 8) * 0.6 + ((nh - th) // 2) * 0.4)
        elif nw > tw:  # slide window horizontally
            win = max(1, round(tw / 8))
            cols = [sum(px[x, y] for y in range(eh)) for x in range(ew)]
            best_x, best = 0, -1
            for x in range(0, max(1, ew - win + 1)):
                s = sum(cols[x : x + win])
                if s > best:
                    best, best_x = s, x
            left = round((best_x * 8) * 0.6 + ((nw - tw) // 2) * 0.4)
    top = min(max(0, top), nh - th)
    left = min(max(0, left), nw - tw)
    img = img.crop((left, top, left + tw, top + th))
    img.save(out_path, format="JPEG", quality=JPEG_QUALITY, optimize=True, progressive=True)
    return f"cropped {tw}x{th} ({out_path.stat().st_size // 1024} KB)"


# --------------------------------------------------------------------------- data.js
def find_items(data_text: str, refresh: bool) -> list[dict]:
    items: list[dict] = []
    block_m = re.search(r"timeline\s*:\s*\[(.*?)\n\s*\],", data_text, re.S)
    if not block_m:
        return items
    for line in block_m.group(1).splitlines():
        s = line.strip()
        if not s.startswith("{") or "passId:" in s:
            continue
        has_auto = "img/auto/" in s
        if ("sceneImg:" in s) and not (refresh and has_auto):
            continue
        g = lambda k: (re.search(rf'{k}\s*:\s*"([^"]+)"', s) or [None, ""])[1]  # noqa: E731
        site = re.search(r'website\s*:\s*\{[^}]*?url\s*:\s*"([^"]+)"', s)
        tips = re.search(r"tips\s*:\s*\[(.*?)\]", s)
        if g("id") and g("title"):
            items.append(
                {
                    "id": g("id"), "title": g("title"), "location": g("location"), "type": g("type"),
                    "region": g("region"), "mapQuery": g("mapQuery"), "tips": tips.group(1) if tips else "",
                    "website": site.group(1) if site else "",
                }
            )
    return items


def inject_scene_img(data_text: str, ev_id: str, rel_path: str) -> str:
    pattern = re.compile(rf'(\{{\s*id\s*:\s*"{re.escape(ev_id)}"[^\n}}]*?)(\s*\}})')

    def repl(m: re.Match) -> str:
        body = m.group(1)
        if "sceneImg:" in body:
            return m.group(0)
        return f'{body}, sceneImg: "{rel_path}"{m.group(2)}'

    return pattern.sub(repl, data_text, count=1)


def fallback_queries(item: dict) -> list[str]:
    loc = f"{item.get('title', '')} {item.get('location', '')}"
    qs: list[str] = []
    for zh, en in KEYWORD_MAP.items():
        if zh in loc:
            qs.append(en)
    if item.get("type") in TYPE_QUERY:
        qs.append(TYPE_QUERY[item["type"]])
    if any(k in loc for k in ("高雄", "鼓山", "左營")):
        qs += ["kaohsiung city taiwan"]
    if any(k in loc for k in ("新竹", "竹北")):
        qs += ["hsinchu taiwan city"]
    if item.get("region") == "tokyo":
        qs += ["tokyo city street winter"]
    qs += ["taiwan city street", "japan winter travel landscape"]
    seen: set[str] = set()
    return [q for q in qs if not (q in seen or seen.add(q))]


# --------------------------------------------------------------------------- main
def main() -> int:
    load_dotenv(ENV_PATH)
    ap = argparse.ArgumentParser(description="Semantic auto-image fetch + 16:9 smart crop into img/auto/")
    ap.add_argument("--query")
    ap.add_argument("--name")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--write-data", action="store_true")
    ap.add_argument("--refresh", action="store_true", help="re-fetch events that already use img/auto/")
    ap.add_argument("--no-og", action="store_true", help="skip og:image of official websites")
    args = ap.parse_args()

    ukey = os.environ.get("UNSPLASH_ACCESS_KEY", "").strip()
    pkey = os.environ.get("PEXELS_API_KEY", "").strip()
    hints = load_hints()
    AUTO_DIR.mkdir(parents=True, exist_ok=True)
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8")) if MANIFEST_PATH.exists() else {}

    def save_manifest() -> None:
        MANIFEST_PATH.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")

    if args.query:
        if not (ukey or pkey):
            print("ERROR: set UNSPLASH_ACCESS_KEY or PEXELS_API_KEY in .env", file=sys.stderr)
            return 1
        out = AUTO_DIR / f"{slugify(args.name or args.query)}.jpg"
        if args.dry_run:
            print(f"[DRY-RUN] '{args.query}' -> {out.relative_to(ROOT)}")
            return 0
        got = None
        if ukey:
            r = search_unsplash(args.query, ukey, [], [])
            if r:
                got = download_unsplash(r[0], ukey)
        if not got and pkey:
            got = search_pexels(args.query, pkey)
        if not got:
            print("No image found.", file=sys.stderr)
            return 1
        print(smart_crop_save(got[0], out))
        manifest[out.stem] = {"path": f"img/auto/{out.name}", "query": args.query, **got[1]}
        save_manifest()
        return 0

    data_text = DATA_JS.read_text(encoding="utf-8")
    items = find_items(data_text, args.refresh)
    if not items:
        print("Nothing to do: every timeline event already has a manual image.")
        return 0
    print(f"{len(items)} event(s) to process:")
    updated = data_text

    for item in items:
        h = hints.get(item["id"], {})
        prefer, avoid = h.get("prefer", []), h.get("avoid", [])
        queries = list(h.get("queries") or []) or ([] if not build_query_safe(item) else [build_query_safe(item)])
        queries += [q for q in fallback_queries(item) if q not in queries]
        site = h.get("ogUrl") or item["website"]
        rel = f"img/auto/{slugify(item['id'])}.jpg"
        out = AUTO_DIR / f"{slugify(item['id'])}.jpg"
        print(f"- {item['id']} ({item['title']})")
        print(f"    site: {site or '-'}\n    queries: {queries[:3]}")
        if args.dry_run:
            continue

        got = None
        if site and not args.no_og:
            got = fetch_og_image(site)
            if got:
                print(f"    picked og:image from {site}")
        if not got and ukey:
            best_hit, best_score, best_q = None, -999, ""
            for i, q in enumerate(queries):
                try:
                    r = search_unsplash(q, ukey, prefer, avoid)
                except Exception as exc:
                    print(f"    search error for '{q}': {exc}")
                    continue
                if not r:
                    print(f"    no results for '{q}'")
                    continue
                hit, sc = r
                print(f"    '{q}' -> best score {sc}: {hit.get('alt_description') or hit.get('description')}")
                if sc > best_score:
                    best_hit, best_score, best_q = hit, sc, q
                if sc > 0 and i < len(h.get("queries", [])):  # a precise query matched well -> stop
                    break
            if best_hit:
                got = download_unsplash(best_hit, ukey)
                got[1]["query"] = best_q
        if not got and pkey:
            for q in queries:
                got = search_pexels(q, pkey)
                if got:
                    got[1]["query"] = q
                    break
        if not got:
            print(f"    [MISS] no image for {item['id']}")
            continue

        print(f"    [OK] {rel}: {smart_crop_save(got[0], out)} <- {got[1].get('source')}")
        manifest[item["id"]] = {"path": rel, "title": item["title"], **got[1]}
        if args.write_data:
            updated = inject_scene_img(updated, item["id"], rel)

    if not args.dry_run:
        save_manifest()
        if args.write_data and updated != data_text:
            DATA_JS.write_text(updated, encoding="utf-8")
            print("data.js updated.")
    return 0


def build_query_safe(item: dict) -> str:
    hay = f"{item.get('title', '')} {item.get('location', '')}"
    for zh, en in KEYWORD_MAP.items():
        if zh in hay:
            return en
    return TYPE_QUERY.get(item.get("type", ""), "")


if __name__ == "__main__":
    raise SystemExit(main())
