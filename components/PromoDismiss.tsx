"use client";

export function PromoDismiss() {
  return (
    <button
      type="button"
      aria-label="Dismiss banner"
      className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full hover:bg-forest/10"
      onClick={() => {
        try {
          sessionStorage.setItem("promo-dismissed", "1");
        } catch {}
        document.documentElement.classList.add("promo-dismissed");
      }}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M6 6l12 12M18 6 6 18" />
      </svg>
    </button>
  );
}
