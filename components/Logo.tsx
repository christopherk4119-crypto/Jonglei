/**
 * Jonglei mark, recreated as SVG from the logo description:
 * two cream cupped hands rising like leaves, a flowing swirl,
 * a sorghum stalk with golden grains, framed by two cream arcs.
 *
 * REAL LOGO: save it as /public/logo.svg (cream/light version, fits a 200x80 slot).
 * It's picked up automatically at build time — no code change.
 */
import fs from "node:fs";
import path from "node:path";

const HAS_LOGO_FILE = fs.existsSync(path.join(process.cwd(), "public", "logo.svg"));

export function LogoMark({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" fill="none">
      {/* framing arcs */}
      <path d="M22 78 A40 40 0 0 1 30 18" stroke="#F5EEDC" strokeWidth="3" strokeLinecap="round" />
      <path d="M78 78 A40 40 0 0 0 70 18" stroke="#F5EEDC" strokeWidth="3" strokeLinecap="round" />
      {/* cupped hands rising like leaves */}
      <path d="M50 86 C33 85 24 70 27 52 C38 57 47 69 50 86Z" fill="#F5EEDC" />
      <path d="M50 86 C67 85 76 70 73 52 C62 57 53 69 50 86Z" fill="#F5EEDC" />
      {/* flowing swirl */}
      <path
        d="M30 66 C40 58 46 70 56 62 C64 56 66 48 60 44"
        stroke="#F5EEDC"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* sorghum stalk */}
      <path d="M50 80 L50 34" stroke="#F5EEDC" strokeWidth="2.4" strokeLinecap="round" />
      {/* golden grains */}
      <g fill="#C9A04A">
        <ellipse cx="50" cy="16" rx="3.2" ry="4.4" />
        <ellipse cx="44.5" cy="22" rx="3" ry="4" transform="rotate(-25 44.5 22)" />
        <ellipse cx="55.5" cy="22" rx="3" ry="4" transform="rotate(25 55.5 22)" />
        <ellipse cx="50" cy="25" rx="3.2" ry="4.4" />
        <ellipse cx="44" cy="30" rx="3" ry="4" transform="rotate(-25 44 30)" />
        <ellipse cx="56" cy="30" rx="3" ry="4" transform="rotate(25 56 30)" />
      </g>
    </svg>
  );
}

export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  if (HAS_LOGO_FILE) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src="/logo.svg" alt="Jonglei Massage & Wellness" width={200} height={80} className="h-14 w-auto" />;
  }
  const text = tone === "light" ? "text-cream" : "text-forest";
  return (
    <span className="flex items-center gap-2.5">
      <span className={`grid place-items-center rounded-full ${tone === "dark" ? "bg-forest" : ""}`}>
        <LogoMark className="h-11 w-11" />
      </span>
      <span className={`flex flex-col leading-none ${text}`}>
        <span className="font-serif text-[1.7rem] font-semibold tracking-wide">Jonglei</span>
        <span className="mt-0.5 text-[0.62rem] font-medium uppercase tracking-[0.22em] opacity-85">
          Massage &amp; Wellness
        </span>
      </span>
    </span>
  );
}
