"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution";

/**
 * Mounted once in the root layout. Renders nothing — just captures
 * UTM/referrer attribution into storage on every page load so the
 * contact form can attach it to lead submissions later.
 */
export function AttributionCapture() {
  useEffect(() => {
    captureAttribution();
  }, []);

  return null;
}
