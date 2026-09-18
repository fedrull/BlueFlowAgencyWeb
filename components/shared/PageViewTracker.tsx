"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/**
 * Fires a single tracking event once, on mount. Used to instrument
 * server-rendered pages (like the homepage) without making the whole
 * page a client component.
 */
export function PageViewTracker({ event, properties }: { event: string; properties?: Record<string, unknown> }) {
  useEffect(() => {
    track(event, properties);
    // Only fire once per mount — properties are captured at that point.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event]);

  return null;
}
