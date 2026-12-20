/**
 * travel-kit-framework/core/auto-media.js
 * 前端行動端低流量與低記憶體補圖引擎（Mobile-First Performance）
 *
 * 遵循 GEMINI.md 規範：
 * 1. 強制為所有動態／靜態 <img> 加上 loading="lazy" 與 decoding="async"
 * 2. 偵測 navigator.connection?.saveData 或離線狀態（!navigator.onLine）時停止外部抓圖，
 *    改用零流量 CSS 品牌漸層 ＋ 圖示補位
 * 3. 折疊或未展開卡片可延後至展開／進入視口才掛載 <img> 節點，節省 iOS Safari RAM
 */

import { applyBrandGradientFallback, attachImageFallback } from './ui-interactions.js';

const TYPE_STYLE_PRESETS = {
  trip: {
    gradient: 'linear-gradient(135deg, #0f172a 0%, #1d4ed8 100%)',
    icon: '✈️',
  },
  explore: {
    gradient: 'linear-gradient(135deg, #064e3b 0%, #0d9488 100%)',
    icon: '🧭',
  },
  coupon: {
    gradient: 'linear-gradient(135deg, #7c2d12 0%, #ea580c 100%)',
    icon: '🎟️',
  },
  default: {
    gradient: 'linear-gradient(135deg, var(--brand-primary, #1e3a5f) 0%, var(--brand-accent, #3b82f6) 100%)',
    icon: '✦',
  },
};

/**
 * 偵測目前是否處於省流模式（Save-Data）或離線狀態。
 * @returns {boolean}
 */
export function isLowDataOrOffline() {
  if (typeof navigator === 'undefined') return false;
  const saveData = Boolean(navigator.connection?.saveData);
  const offline = navigator.onLine === false;
  return saveData || offline;
}

/**
 * 判斷 URL 是否為外部網路圖片（非本地相對路徑、data URI 或 blob）。
 * @param {string} src
 * @returns {boolean}
 */
export function isExternalMediaUrl(src) {
  if (!src || typeof src !== 'string') return false;
  const trimmed = src.trim();
  if (!/^https?:\/\//i.test(trimmed)) return false;
  if (typeof window !== 'undefined' && window.location) {
    try {
      return new URL(trimmed).origin !== window.location.origin;
    } catch {
      return true;
    }
  }
  return true;
}

/**
 * 強制設定圖片的延遲載入與非同步解碼屬性，降低 iOS Safari 記憶體峰值。
 * @param {HTMLImageElement} imgEl
 * @returns {HTMLImageElement}
 */
export function enforceLazyMedia(imgEl) {
  if (!imgEl) return imgEl;
  imgEl.loading = 'lazy';
  imgEl.decoding = 'async';
  imgEl.setAttribute('loading', 'lazy');
  imgEl.setAttribute('decoding', 'async');
  return imgEl;
}

/**
 * 依卡片型態（trip / explore / coupon）取得品牌漸層與圖示預設值。
 * @param {string} [cardType='default']
 * @returns {{ gradient: string, icon: string }}
 */
export function getMediaPreset(cardType = 'default') {
  return TYPE_STYLE_PRESETS[cardType] || TYPE_STYLE_PRESETS.default;
}

/**
 * 為媒體容器執行低流量／防破圖渲染。
 * - 若無圖片來源，或處於 Save-Data / 離線狀態且目標為外部圖源：直接套用零流量 CSS 品牌漸層＋圖示補位。
 * - 否則建立或強化 <img>（強制 loading="lazy" 與 decoding="async"），並掛載防破圖退回機制。
 *
 * @param {HTMLElement} containerEl
 * @param {Object} [options]
 * @param {string} [options.src] 圖片網址（本地 WebP 或外部圖源）
 * @param {string} [options.alt='']
 * @param {'trip'|'explore'|'coupon'|'default'} [options.cardType='default']
 * @param {string} [options.fallbackLabel='']
 * @param {string} [options.customGradient]
 * @param {string} [options.customIcon]
 * @param {boolean} [options.deferMount=false] 若為 true（例如折疊中卡片），先只渲染漸層占位，不掛載 <img> 節點
 * @returns {HTMLImageElement|null}
 */
export function hydrateMediaContainer(
  containerEl,
  {
    src = '',
    alt = '',
    cardType = 'default',
    fallbackLabel = '',
    customGradient,
    customIcon,
    deferMount = false,
  } = {}
) {
  if (!containerEl) return null;

  const preset = getMediaPreset(cardType);
  const gradient = customGradient || preset.gradient;
  const icon = customIcon || preset.icon;

  const applyFallbackOnly = () => {
    applyBrandGradientFallback(containerEl, {
      gradient,
      icon,
      label: fallbackLabel || alt,
    });
    return null;
  };

  if (deferMount || !src) {
    return applyFallbackOnly();
  }

  if (isLowDataOrOffline() && isExternalMediaUrl(src)) {
    return applyFallbackOnly();
  }

  let imgEl = containerEl.querySelector('img');
  if (!imgEl) {
    imgEl = document.createElement('img');
    containerEl.appendChild(imgEl);
  }

  enforceLazyMedia(imgEl);
  imgEl.alt = alt;
  imgEl.src = src;

  attachImageFallback(imgEl, {
    containerEl,
    gradient,
    icon,
    label: fallbackLabel || alt,
  });

  return imgEl;
}

/**
 * 批次強化頁面上所有現存 <img> 節點（補上 lazy / async 與防破圖監聽）。
 * @param {ParentNode} [root=document]
 * @param {string} [selector='img']
 */
export function optimizeExistingImages(root = document, selector = 'img') {
  if (!root || typeof root.querySelectorAll !== 'function') return;
  const images = root.querySelectorAll(selector);
  images.forEach((img) => {
    enforceLazyMedia(img);
    const cardType = img.closest('[data-card-type]')?.getAttribute('data-card-type') || 'default';
    const preset = getMediaPreset(cardType);
    attachImageFallback(img, {
      gradient: preset.gradient,
      icon: preset.icon,
      label: img.alt || '',
    });
  });
}

const LIVE_MEDIA_CACHE = new Map();

/**
 * 依行程／探索項目關鍵字產生適合 Wikimedia Commons 搜尋的查詢詞。
 * @param {Object} item
 * @returns {string}
 */
export function buildMediaSearchQuery(item = {}) {
  const title = String(item.title || item.name || '').replace(/^\d+｜/, '').trim();
  const loc = String(item.location || item.address || '').trim();
  const hay = `${title} ${loc} ${item.type || ''} ${item.cat || ''}`.toLowerCase();

  if (/送機|接機|機場接送|limousine|利木津|skyliner|haruka|n'ex/.test(hay)) {
    return `${loc || title} airport terminal`.trim();
  }
  if (/flight|航班|班機|航空|起飛|降落/.test(hay)) {
    const dest = loc.includes('→') ? loc.split('→').pop().trim() : (loc || title);
    return `${dest} city skyline`.trim();
  }
  if (/巴士|bus|高鐵|新幹線|shinkansen|willer|鐵道|電車/.test(hay)) {
    return `${title} train bus`.trim();
  }
  return (title || loc).trim();
}

/**
 * 免金鑰即時查詢輕量縮圖（Wikimedia Commons → 官網品牌圖示端點）。
 * 若處於 Save-Data 或離線狀態，直接回傳 null 以維持零流量。
 * @param {Object} item
 * @param {Object} [options]
 * @param {number} [options.thumbWidth=640]
 * @returns {Promise<string|null>}
 */
export async function resolveLiveMediaUrl(item = {}, { thumbWidth = 640 } = {}) {
  if (isLowDataOrOffline()) return null;

  const query = buildMediaSearchQuery(item);
  const officialUrl = item.officialUrl || item.url || item.website?.url || '';
  const cacheKey = `${query}|${officialUrl}`;

  if (LIVE_MEDIA_CACHE.has(cacheKey)) {
    return LIVE_MEDIA_CACHE.get(cacheKey);
  }

  // 1. 嘗試 Wikimedia Commons 免金鑰 CORS 端點
  if (query && typeof fetch === 'function') {
    try {
      const params = new URLSearchParams({
        action: 'query',
        format: 'json',
        origin: '*',
        generator: 'search',
        gsrsearch: `${query} filetype:bitmap`,
        gsrnamespace: '6',
        gsrlimit: '4',
        prop: 'imageinfo',
        iiprop: 'url|mime',
        iiurlwidth: String(thumbWidth),
      });
      const resp = await fetch(`https://commons.wikimedia.org/w/api.php?${params.toString()}`);
      if (resp.ok) {
        const data = await resp.json();
        const pages = Object.values(data?.query?.pages || {});
        for (const p of pages) {
          const info = p?.imageinfo?.[0];
          const mime = info?.mime || '';
          if (mime.startsWith('image/') && !mime.includes('svg')) {
            const url = info.thumburl || info.url;
            if (url) {
              LIVE_MEDIA_CACHE.set(cacheKey, url);
              return url;
            }
          }
        }
      }
    } catch {
      // 忽略網路或 CORS 錯誤，繼續嘗試品牌圖示或退回漸層
    }
  }

  // 2. 退而求其次：若有官網網址，使用品牌高解析圖示端點
  if (officialUrl && /^https?:\/\//i.test(officialUrl)) {
    try {
      const domain = new URL(officialUrl).hostname;
      if (domain) {
        const iconUrl = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=256`;
        LIVE_MEDIA_CACHE.set(cacheKey, iconUrl);
        return iconUrl;
      }
    } catch {
      // 忽略無效網址
    }
  }

  LIVE_MEDIA_CACHE.set(cacheKey, null);
  return null;
}

/**
 * 對沒有本地圖片的卡片容器執行非同步即時補圖；
 * 若處於 Save-Data / 離線或抓圖失敗，安全退回 CSS 品牌漸層＋圖示。
 * @param {HTMLElement} containerEl
 * @param {Object} item
 * @param {Object} [options]
 * @param {'trip'|'explore'|'coupon'|'default'} [options.cardType='trip']
 * @param {string} [options.customIcon]
 * @param {string} [options.fallbackLabel]
 */
export async function hydrateSmartMedia(
  containerEl,
  item = {},
  { cardType = 'trip', customIcon, fallbackLabel = '' } = {}
) {
  if (!containerEl) return;
  const label = fallbackLabel || item.title || item.name || '';
  const preset = getMediaPreset(cardType);

  // 先套用零流量漸層作為即時底圖（避免閃爍）
  applyBrandGradientFallback(containerEl, {
    gradient: preset.gradient,
    icon: customIcon || preset.icon,
    label,
  });

  if (isLowDataOrOffline()) return;

  const liveUrl = await resolveLiveMediaUrl(item);
  if (!liveUrl || !containerEl.isConnected) return;

  const imgEl = document.createElement('img');
  enforceLazyMedia(imgEl);
  imgEl.alt = label;
  imgEl.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;position:relative;z-index:1;';

  imgEl.addEventListener('load', () => {
    const badge = containerEl.querySelector('.media-fallback-badge');
    if (badge) badge.remove();
    containerEl.classList.remove('media-fallback-active');
  }, { once: true });

  attachImageFallback(imgEl, {
    containerEl,
    gradient: preset.gradient,
    icon: customIcon || preset.icon,
    label,
  });

  imgEl.src = liveUrl;
  containerEl.prepend(imgEl);
}
