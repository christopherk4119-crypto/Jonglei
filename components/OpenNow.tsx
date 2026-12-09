"use client";

import { useEffect, useState } from "react";
import type { Hours } from "@/lib/site";
import { fmt } from "@/lib/hours";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;

/** Live open/closed status from config hours, in Alberta time. Renders nothing without hours. */
export function OpenNow({ hours }: { hours: Hours[] }) {
  const [state, setState] = useState<null | { open: boolean; until?: string }>(null);

  useEffect(() => {
    const calc = () => {
      const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Edmonton",
        weekday: "long",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(new Date());
      const day = parts.find((p) => p.type === "weekday")?.value as (typeof DAYS)[number];
      const hh = parts.find((p) => p.type === "hour")?.value ?? "00";
      const mm = parts.find((p) => p.type === "minute")?.value ?? "00";
      const now = `${hh === "24" ? "00" : hh}:${mm}`;
      const today = hours.find((h) => h.days.includes(day) && h.opens <= now && now < h.closes);
      setState(today ? { open: true, until: today.closes } : { open: false });
    };
    calc();
    const t = setInterval(calc, 60_000);
    return () => clearInterval(t);
  }, [hours]);

  if (!hours.length) return null;
  // Reserve the line's height before hydration so nothing shifts.
  return (
    <p className="flex min-h-[28px] items-center gap-2 text-sm font-semibold" aria-live="polite">
      {state && (
        <>
          <span className={`h-2.5 w-2.5 rounded-full ${state.open ? "bg-green-500" : "bg-cream/40"}`} aria-hidden="true" />
          {state.open ? `Open now · until ${fmt(state.until!)}` : "Closed now"}
        </>
      )}
    </p>
  );
}
