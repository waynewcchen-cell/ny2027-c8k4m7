/**
 * travel-kit-framework/core/map-links.js
 * 零建置雙地圖跳轉連結生成器（Google Maps + Apple Maps）
 *
 * 支援：
 * 1. 單點搜尋／座標／Place ID 導航連結
 * 2. 出發地（origin）→ 目的地（destination）雙地圖路線跳轉連結
 * 3. 交通模式映射（driving / transit / walking）
 */

const APPLE_DIRFLG_MAP = {
  driving: 'd',
  walking: 'w',
  transit: 'r',
};

const GOOGLE_TRAVELMODE_MAP = {
  driving: 'driving',
  walking: 'walking',
  transit: 'transit',
};

/**
 * 格式化座標或文字地點為查詢字串。
 * @param {{ query?: string, lat?: number, lng?: number } | string} point
 * @returns {string}
 */
function formatPoint(point) {
  if (!point) return '';
  if (typeof point === 'string') return point.trim();
  if (typeof point.lat === 'number' && typeof point.lng === 'number') {
    return `${point.lat},${point.lng}`;
  }
  return (point.query || point.label || '').trim();
}

/**
 * 產生 Google Maps 連結（支援單點搜尋或路線規劃）。
 * @param {Object} params
 * @param {string} [params.query] 地點名稱或地址
 * @param {number} [params.lat] 緯度
 * @param {number} [params.lng] 經度
 * @param {string} [params.placeId] Google Place ID
 * @param {string|{ query?: string, lat?: number, lng?: number }} [params.origin] 出發地（有設定時產生路線連結）
 * @param {string|{ query?: string, lat?: number, lng?: number }} [params.destination] 目的地
 * @param {'driving'|'transit'|'walking'} [params.mode='transit']
 * @returns {string}
 */
export function buildGoogleMapsUrl({
  query = '',
  lat,
  lng,
  placeId = '',
  origin,
  destination,
  mode = 'transit',
} = {}) {
  const destStr = formatPoint(destination) || formatPoint({ query, lat, lng });
  const origStr = formatPoint(origin);

  if (origStr && destStr) {
    const url = new URL('https://www.google.com/maps/dir/');
    url.searchParams.set('api', '1');
    url.searchParams.set('origin', origStr);
    url.searchParams.set('destination', destStr);
    if (GOOGLE_TRAVELMODE_MAP[mode]) {
      url.searchParams.set('travelmode', GOOGLE_TRAVELMODE_MAP[mode]);
    }
    return url.toString();
  }

  const url = new URL('https://www.google.com/maps/search/');
  url.searchParams.set('api', '1');
  if (destStr) {
    url.searchParams.set('query', destStr);
  }
  if (placeId) {
    url.searchParams.set('query_place_id', placeId);
  }
  return url.toString();
}

/**
 * 產生 Apple Maps 連結（支援單點搜尋或路線規劃）。
 * @param {Object} params
 * @param {string} [params.query] 地點名稱或地址
 * @param {number} [params.lat] 緯度
 * @param {number} [params.lng] 經度
 * @param {string} [params.label] 地點顯示標籤
 * @param {string|{ query?: string, lat?: number, lng?: number }} [params.origin] 出發地
 * @param {string|{ query?: string, lat?: number, lng?: number }} [params.destination] 目的地
 * @param {'driving'|'transit'|'walking'} [params.mode='transit']
 * @returns {string}
 */
export function buildAppleMapsUrl({
  query = '',
  lat,
  lng,
  label = '',
  origin,
  destination,
  mode = 'transit',
} = {}) {
  const url = new URL('https://maps.apple.com/');
  const origStr = formatPoint(origin);
  const destStr = formatPoint(destination) || formatPoint({ query, lat, lng });

  if (origStr && destStr) {
    url.searchParams.set('saddr', origStr);
    url.searchParams.set('daddr', destStr);
    url.searchParams.set('dirflg', APPLE_DIRFLG_MAP[mode] || 'r');
    return url.toString();
  }

  if (typeof lat === 'number' && typeof lng === 'number') {
    url.searchParams.set('ll', `${lat},${lng}`);
    if (label || query) {
      url.searchParams.set('q', label || query);
    }
  } else if (destStr) {
    url.searchParams.set('q', destStr);
  }
  return url.toString();
}

/**
 * 同時產生 Google Maps 與 Apple Maps 雙地圖跳轉連結。
 * @param {Object} params
 * @returns {{ google: string, apple: string }}
 */
export function createMapLinks(params = {}) {
  return {
    google: buildGoogleMapsUrl(params),
    apple: buildAppleMapsUrl(params),
  };
}

/**
 * 產生「出發地 → 目的地」雙地圖路線跳轉連結（buildRouteLinks 語意別名）。
 * @param {Object} params
 * @param {string|{ query?: string, lat?: number, lng?: number }} params.origin
 * @param {string|{ query?: string, lat?: number, lng?: number }} params.destination
 * @param {'driving'|'transit'|'walking'} [params.mode='transit']
 * @returns {{ google: string, apple: string }}
 */
export function buildRouteLinks({ origin, destination, mode = 'transit' } = {}) {
  return createMapLinks({ origin, destination, mode });
}

/**
 * 判斷目前裝置是否為 Apple 生態系（iOS / iPadOS / macOS），供 UI 排序或強調顯示用。
 * @returns {boolean}
 */
export function isAppleDevice() {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return /iPhone|iPad|iPod|Macintosh/i.test(ua);
}
