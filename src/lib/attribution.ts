const ATTRIBUTION_KEY = "lutphone_attribution_v1";
const TRACKING_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

export type AttributionSnapshot = Partial<Record<(typeof TRACKING_KEYS)[number], string>> & {
  landing_page: string;
  referrer?: string;
  captured_at: string;
};

/** 保存首次可识别来源；不收集卡密、支付信息或其他个人资料。 */
export function captureAttribution() {
  if (typeof window === "undefined" || window.localStorage.getItem(ATTRIBUTION_KEY)) return;

  const search = new URLSearchParams(window.location.search);
  const snapshot: AttributionSnapshot = {
    landing_page: window.location.pathname,
    captured_at: new Date().toISOString(),
  };

  for (const key of TRACKING_KEYS) {
    const value = search.get(key);
    if (value) snapshot[key] = value;
  }
  if (document.referrer) snapshot.referrer = document.referrer;

  window.localStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(snapshot));
}

function readAttribution(): AttributionSnapshot | null {
  try {
    const raw = window.localStorage.getItem(ATTRIBUTION_KEY);
    return raw ? (JSON.parse(raw) as AttributionSnapshot) : null;
  } catch {
    return null;
  }
}

/** 将可识别的 UTM 透传到支付页，便于支付平台或回传系统保存来源。 */
export function buildProductUrl(productUrl: string) {
  const url = new URL(productUrl);
  const snapshot = readAttribution();
  if (!snapshot) return url.toString();
  for (const key of TRACKING_KEYS) {
    if (snapshot[key] && !url.searchParams.has(key)) url.searchParams.set(key, snapshot[key]);
  }
  return url.toString();
}

/** GA4/GTM 接入后可直接监听 dataLayer 中的标准事件。 */
export function recordEvent(event: string) {
  const dataLayer = (window as Window & { dataLayer?: Array<Record<string, unknown>> }).dataLayer;
  dataLayer?.push({ event, ...readAttribution() });
}
