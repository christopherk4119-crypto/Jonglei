import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { SwirlDivider } from "./SwirlDivider";

/**
 * Real photo if the file exists in /public, otherwise a solid brand-colour block.
 * Never a stock photo. Drop the .webp into /public/images and it appears — no code change.
 */
export function BrandImage({
  src,
  alt,
  aspect = "aspect-[4/5]",
  sizes = "(min-width: 768px) 45vw, 100vw",
  priority = false,
  tone = "forest",
  className = "",
}: {
  src: string;
  alt: string;
  aspect?: string;
  sizes?: string;
  priority?: boolean;
  tone?: "forest" | "sage";
  className?: string;
}) {
  const exists = fs.existsSync(path.join(process.cwd(), "public", src));
  // Without a real photo, keep the block short on phones so it doesn't push content below the fold.
  const desktop: Record<string, string> = { "aspect-[4/5]": "md:aspect-[4/5]", "aspect-[4/3]": "md:aspect-[4/3]" };
  const box = exists ? aspect : `aspect-[16/7] ${desktop[aspect] ?? "md:aspect-[4/3]"}`;
  return (
    <div className={`relative overflow-hidden rounded-xl ${box} ${className}`}>
      {exists ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div
          aria-hidden="true"
          className={`flex h-full w-full items-end justify-center pb-4 md:pb-8 ${tone === "forest" ? "bg-forest" : "bg-sage-deep"}`}
        >
          <SwirlDivider tone={tone === "forest" ? "cream" : "forest"} />
        </div>
      )}
    </div>
  );
}
