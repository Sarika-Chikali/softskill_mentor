declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/**
 * Pushes a conversion/engagement event to the GTM dataLayer. No-ops safely
 * when GTM isn't configured (no NEXT_PUBLIC_GTM_ID set) so these calls are
 * always safe to leave in place.
 */
export function trackEvent(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined" || !window.dataLayer) return;
  window.dataLayer.push({ event, ...params });
}
