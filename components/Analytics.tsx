"use client";

import Script from "next/script";
import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

/**
 * GA4, loaded lazily (after the page is idle) so it never competes with first paint.
 * Tracks clicks on anything with data-track:
 *   book_click (with data-location), phone_click, gift_card_click
 * plus contact form submissions (fired from ContactForm as generate_lead).
 * Renders nothing when site.analytics.ga4Id is empty.
 */
export function Analytics({ id }: { id: string }) {
  useEffect(() => {
    if (!id) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", id);

    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-track]");
      if (!el) return;
      window.gtag("event", el.dataset.track, {
        page_path: location.pathname,
        booking_location: el.dataset.location ?? undefined,
        link_url: (el as HTMLAnchorElement).href,
        transport_type: "beacon",
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [id]);

  if (!id) return null;
  return <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="lazyOnload" />;
}

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", name, { page_path: location.pathname, ...params });
  }
}
