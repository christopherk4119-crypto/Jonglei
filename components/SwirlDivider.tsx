/**
 * Signature element: a thin flowing swirl line (from the logo) with a
 * sorghum-grain dot motif. Draws in when scrolled into view.
 */
export function SwirlDivider({
  tone = "gold",
  className = "",
}: {
  tone?: "gold" | "cream" | "forest";
  className?: string;
}) {
  const stroke = tone === "cream" ? "#F5EEDC" : tone === "forest" ? "#1F3322" : "#C9A04A";
  return (
    <div data-reveal className={`flex justify-center ${className}`} aria-hidden="true">
      <svg viewBox="0 0 320 40" className="h-8 w-64 sm:w-80" fill="none">
        <path
          className="swirl-path"
          pathLength={1}
          d="M4 24 C40 24 52 8 80 10 C104 12 108 32 132 30 C146 29 152 20 148 15 C144 10 134 14 138 21 C142 28 156 28 164 20 C176 8 196 34 222 30 C248 26 262 12 290 16 C302 18 310 22 316 22"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <g fill="#C9A04A" className="grain-dot">
          <ellipse cx="160" cy="6" rx="2.2" ry="3" />
          <ellipse cx="153" cy="9" rx="1.8" ry="2.6" transform="rotate(-30 153 9)" />
          <ellipse cx="167" cy="9" rx="1.8" ry="2.6" transform="rotate(30 167 9)" />
        </g>
      </svg>
    </div>
  );
}

/** Small three-grain sorghum motif used as a bullet / eyebrow accent. */
export function GrainDots({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 12" className={`h-3 w-[18px] ${className}`} aria-hidden="true">
      <g fill="#C9A04A">
        <ellipse cx="9" cy="4" rx="2.2" ry="3" />
        <ellipse cx="3.5" cy="7" rx="1.8" ry="2.6" transform="rotate(-30 3.5 7)" />
        <ellipse cx="14.5" cy="7" rx="1.8" ry="2.6" transform="rotate(30 14.5 7)" />
      </g>
    </svg>
  );
}
