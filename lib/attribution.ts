const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

type UtmKey = (typeof UTM_KEYS)[number];
export type UtmParams = Partial<Record<UtmKey, string>>;

export interface AttributionTouch extends UtmParams {
  referrer: string;
  landingPage: string;
  capturedAt: string;
}

export interface Attribution {
  firstTouch: AttributionTouch | null;
  lastTouch: AttributionTouch | null;
}

const FIRST_TOUCH_KEY = "uwm_attribution_first_touch";
const LAST_TOUCH_KEY = "uwm_attribution_last_touch";

function readUtmParams(url: URL): UtmParams {
  const params: UtmParams = {};
  for (const key of UTM_KEYS) {
    const value = url.searchParams.get(key);
    if (value) params[key] = value;
  }
  return params;
}

/**
 * Captures marketing attribution (UTM params + referrer) on page load.
 * First-touch is written once per browser and never overwritten — it's the
 * campaign that originally brought this visitor in. Last-touch is refreshed
 * whenever new UTM params show up, capturing the most recent campaign touch.
 * Safe no-op when nothing is present (organic/direct visits store nothing).
 */
export function captureAttribution() {
  if (typeof window === "undefined") return;

  const url = new URL(window.location.href);
  const utmParams = readUtmParams(url);
  const hasUtm = Object.keys(utmParams).length > 0;

  try {
    if (!window.localStorage.getItem(FIRST_TOUCH_KEY) && hasUtm) {
      const touch: AttributionTouch = {
        ...utmParams,
        referrer: document.referrer || "direct",
        landingPage: url.pathname,
        capturedAt: new Date().toISOString(),
      };
      window.localStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify(touch));
    }

    if (hasUtm) {
      const touch: AttributionTouch = {
        ...utmParams,
        referrer: document.referrer || "direct",
        landingPage: url.pathname,
        capturedAt: new Date().toISOString(),
      };
      window.sessionStorage.setItem(LAST_TOUCH_KEY, JSON.stringify(touch));
    }
  } catch {
    // Storage unavailable (private browsing, etc.) — attribution is best-effort.
  }
}

export function getAttribution(): Attribution {
  if (typeof window === "undefined") {
    return { firstTouch: null, lastTouch: null };
  }

  try {
    const firstTouch = window.localStorage.getItem(FIRST_TOUCH_KEY);
    const lastTouch = window.sessionStorage.getItem(LAST_TOUCH_KEY);
    return {
      firstTouch: firstTouch ? (JSON.parse(firstTouch) as AttributionTouch) : null,
      lastTouch: lastTouch ? (JSON.parse(lastTouch) as AttributionTouch) : null,
    };
  } catch {
    return { firstTouch: null, lastTouch: null };
  }
}
