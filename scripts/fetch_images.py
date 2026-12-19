#!/usr/bin/env python3
"""Auto-fetch & optimize travel images from Unsplash or Pexels API into img/auto/.

Usage:
  python scripts/fetch_images.py --dry-run
  python scripts/fetch_images.py --write-data
  python scripts/fetch_images.py --query "Tokyo Ikebukuro night street" --name ikebukuro

Environment variables (loaded from .env in project root if present):
  UNSPLASH_ACCESS_KEY=...
  PEXELS_API_KEY=...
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

ROOT = Path(__file__).resolve().parent.parent
DATA_JS = ROOT / "data.js"
AUTO_DIR = ROOT / "img" / "auto"
MANIFEST_PATH = AUTO_DIR / "manifest.json"
ENV_PATH = ROOT / ".env"

MAX_WIDTH = 1200
JPEG_QUALITY = 82

# Optional keyword hints for common Chinese/Japanese travel terms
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
    "長榮": "airplane wing sky travel",
    "機場": "airport terminal departure",
    "接機": "black van airport transfer",
    "送機": "black van airport transfer",
    "飯店": "modern hotel room japan",
    "壽司": "japanese sushi omakase",
    "燒肉": "japanese yakiniku grill beef",
    "すき焼き": "japanese sukiyaki hotpot",
    "しゃぶ": "japanese shabu shabu hotpot",
    "火鍋": "taiwanese hotpot dining",
    "牙醫": "modern dental clinic interior",
    "診所": "medical clinic interior",
    "北埔": "taiwan old street village",
    "家族": "family dinner warm table",
}


def load_dotenv(path: Path) -> None:
    if not path.exists():
        return
    for raw in path.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        k = k.strip()
        v = v.strip().strip('"').strip("'")
        if k and k not in os.environ:
            os.environ[k] = v


def slugify(text: str) -> str:
    s = re.sub(r"[^a-zA-Z0-9_-]+", "-", text.lower()).strip("-")
    return s[:48] or "auto-image"


def build_query(item: dict) -> str:
    if item.get("keywords"):
        kws = item["keywords"]
        return " ".join(kws) if isinstance(kws, list) else str(kws)
    hay = f"{item.get('title', '')} {item.get('location', '')}"
    for zh, en in KEYWORD_MAP.items():
        if zh in hay:
            return en
    t = item.get("type", "")
    fallback_by_type = {
        "flight": "airplane travel sky",
        "transfer": "train station japan",
        "stay": "cozy hotel room",
        "dining": "japanese restaurant food",
        "ski": "skiing powder snow japan",
        "family": "family gathering dinner",
        "medical": "modern clinic interior",
        "civic": "city hall building taiwan",
    }
    return fallback_by_type.get(t, "japan winter travel landscape")


def fallback_queries(item: dict) -> list[str]:
    """Progressively more generic English queries, so every card ends up with an image."""
    loc = f"{item.get('title', '')} {item.get('location', '')}"
    region = item.get("region", "")
    qs: list[str] = []
    if any(k in loc for k in ("高雄", "鼓山", "左營", "鹽埕")):
        qs += ["kaohsiung city taiwan", "kaohsiung harbor"]
    if any(k in loc for k in ("新竹", "竹北", "監理所")):
        qs += ["hsinchu taiwan city", "taiwan street"]
    if any(k in loc for k in ("桃園", "台北", "臺北")):
        qs += ["taipei city skyline", "taiwan street"]
    if region == "tokyo" or any(k in loc for k in ("東京", "池袋", "銀座")):
        qs += ["tokyo city street winter", "tokyo skyline"]
    if region == "madarao" or "斑尾" in loc:
        qs += ["japan ski resort snow", "snowy mountain japan"]
    qs += ["taiwan city street", "japan winter travel landscape", "travel winter landscape"]
    seen: set[str] = set()
    return [q for q in qs if not (q in seen or seen.add(q))]


def fetch_json(url: str, headers: dict[str, str]) -> dict:
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=20) as resp:
        return json.loads(resp.read().decode("utf-8"))


def download_bytes(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": "ny2027-image-fetcher/1.0"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read()


def search_unsplash(query: str, key: str) -> tuple[str, dict] | None:
    params = urllib.parse.urlencode({"query": query, "per_page": 1, "orientation": "landscape"})
    url = f"https://api.unsplash.com/search/photos?{params}"
    data = fetch_json(url, {"Authorization": f"Client-ID {key}", "Accept-Version": "v1"})
    results = data.get("results") or []
    if not results:
        return None
    hit = results[0]
    img_url = hit.get("urls", {}).get("regular") or hit.get("urls", {}).get("full")
    if not img_url:
        return None
    meta = {
        "source": "unsplash",
        "author": hit.get("user", {}).get("name", ""),
        "link": hit.get("links", {}).get("html", ""),
        "query": query,
    }
    return img_url, meta


def search_pexels(query: str, key: str) -> tuple[str, dict] | None:
    params = urllib.parse.urlencode({"query": query, "per_page": 1, "orientation": "landscape"})
    url = f"https://api.pexels.com/v1/search?{params}"
    data = fetch_json(url, {"Authorization": key})
    photos = data.get("photos") or []
    if not photos:
        return None
    hit = photos[0]
    img_url = hit.get("src", {}).get("large2x") or hit.get("src", {}).get("large")
    if not img_url:
        return None
    meta = {
        "source": "pexels",
        "author": hit.get("photographer", ""),
        "link": hit.get("url", ""),
        "query": query,
    }
    return img_url, meta


def optimize_to_jpeg(raw: bytes, out_path: Path) -> None:
    try:
        from PIL import Image  # type: ignore

        img = Image.open(io.BytesIO(raw)).convert("RGB")
        if img.width > MAX_WIDTH:
            new_h = int(img.height * (MAX_WIDTH / img.width))
            img = img.resize((MAX_WIDTH, new_h), Image.Resampling.LANCZOS)
        img.save(out_path, format="JPEG", quality=JPEG_QUALITY, optimize=True)
    except ImportError:
        out_path.write_bytes(raw)


def find_missing_timeline_items(data_text: str) -> list[dict]:
    """Parse timeline event objects that lack sceneImg and passId."""
    items: list[dict] = []
    block_m = re.search(r"timeline\s*:\s*\[(.*?)\n\s*\],", data_text, re.S)
    if not block_m:
        return items
    for line in block_m.group(1).splitlines():
        s = line.strip()
        if not s.startswith("{"):
            continue
        if "sceneImg:" in s or "passId:" in s:
            continue
        id_m = re.search(r'id\s*:\s*"([^"]+)"', s)
        title_m = re.search(r'title\s*:\s*"([^"]+)"', s)
        loc_m = re.search(r'location\s*:\s*"([^"]+)"', s)
        type_m = re.search(r'type\s*:\s*"([^"]+)"', s)
        reg_m = re.search(r'region\s*:\s*"([^"]+)"', s)
        if id_m and title_m:
            items.append(
                {
                    "id": id_m.group(1),
                    "title": title_m.group(1),
                    "location": loc_m.group(1) if loc_m else "",
                    "type": type_m.group(1) if type_m else "",
                    "region": reg_m.group(1) if reg_m else "",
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


def main() -> int:
    load_dotenv(ENV_PATH)
    parser = argparse.ArgumentParser(description="Fetch & optimize images into img/auto/")
    parser.add_argument("--query", help="Manual search query")
    parser.add_argument("--name", help="Output filename stem for --query")
    parser.add_argument("--provider", choices=["auto", "unsplash", "pexels"], default="auto")
    parser.add_argument("--dry-run", action="store_true", help="List items & queries without downloading")
    parser.add_argument("--write-data", action="store_true", help="Write downloaded img/auto/ paths back to data.js")
    args = parser.parse_args()

    unsplash_key = os.environ.get("UNSPLASH_ACCESS_KEY", "").strip()
    pexels_key = os.environ.get("PEXELS_API_KEY", "").strip()

    def search(q: str) -> tuple[str, dict] | None:
        if args.provider in ("auto", "unsplash") and unsplash_key:
            res = search_unsplash(q, unsplash_key)
            if res:
                return res
        if args.provider in ("auto", "pexels") and pexels_key:
            return search_pexels(q, pexels_key)
        return None

    AUTO_DIR.mkdir(parents=True, exist_ok=True)
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8")) if MANIFEST_PATH.exists() else {}

    if args.query:
        stem = slugify(args.name or args.query)
        out_path = AUTO_DIR / f"{stem}.jpg"
        if args.dry_run:
            print(f"[DRY-RUN] {stem} -> query='{args.query}' -> {out_path.relative_to(ROOT)}")
            return 0
        if not unsplash_key and not pexels_key:
            print("ERROR: Set UNSPLASH_ACCESS_KEY or PEXELS_API_KEY in .env first.", file=sys.stderr)
            return 1
        hit = search(args.query)
        if not hit:
            print(f"No image found for query: {args.query}", file=sys.stderr)
            return 1
        img_url, meta = hit
        optimize_to_jpeg(download_bytes(img_url), out_path)
        manifest[stem] = {"path": f"img/auto/{stem}.jpg", **meta}
        MANIFEST_PATH.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"Saved {out_path.relative_to(ROOT)} ({meta['source']})")
        return 0

    data_text = DATA_JS.read_text(encoding="utf-8")
    missing = find_missing_timeline_items(data_text)
    if not missing:
        print("All timeline items already have manual sceneImg or passId.")
        return 0

    print(f"Found {len(missing)} timeline items without manual sceneImg/passId:")
    updated_text = data_text
    for item in missing:
        q = build_query(item)
        stem = slugify(item["id"])
        rel = f"img/auto/{stem}.jpg"
        out_path = AUTO_DIR / f"{stem}.jpg"
        if args.dry_run:
            print(f"  - {item['id']} ({item['title']}) -> query='{q}' -> {rel}")
            continue
        if not unsplash_key and not pexels_key:
            print("ERROR: Set UNSPLASH_ACCESS_KEY or PEXELS_API_KEY in .env first.", file=sys.stderr)
            return 1
        if out_path.exists():
            print(f"  [SKIP] {rel} already exists")
        else:
            hit = search(q)
            if not hit:
                for fq in fallback_queries(item):
                    print(f"  [RETRY] {item['id']}: '{q}' had no result -> trying '{fq}'")
                    hit = search(fq)
                    if hit:
                        break
            if not hit:
                print(f"  [MISS] {item['id']}: no image found even with fallback queries")
                continue
            img_url, meta = hit
            optimize_to_jpeg(download_bytes(img_url), out_path)
            manifest[item["id"]] = {"path": rel, "title": item["title"], **meta}
            print(f"  [OK]   {rel} ({meta['source']})")
        if args.write_data:
            updated_text = inject_scene_img(updated_text, item["id"], rel)

    if not args.dry_run:
        MANIFEST_PATH.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
        if args.write_data and updated_text != data_text:
            DATA_JS.write_text(updated_text, encoding="utf-8")
            print("Updated data.js with img/auto/ paths.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
