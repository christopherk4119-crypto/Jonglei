# Jonglei Massage & Wellness: website

Single-page site built with Next.js (App Router, TypeScript) and Tailwind CSS, ready for Vercel.

## Local setup

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check
```

Requires Node 18.18+ (Node 20+ recommended).

## Edit business details: `lib/site.ts`

Everything lives in one place: name, email, phone, location, hours, services, booking URL, review info, social links, colours, domain.
Search the project for `CONFIRM WITH CLIENT` to find every placeholder.

- **Phone:** set `phone: { display: "403-555-1234", tel: "+14035551234" }`. A Call button then appears in the header badge, contact panel, footer and mobile bar automatically.
- **Hours:** set `hours` (shown on the page) and `openingHoursSchema` (for Google).
- **Domain:** set `url` to the final domain (used for canonical, sitemap, Open Graph).
- **FAQ:** edit `lib/faq.ts`. Set `confirmed: true` on an answer once it's real so it's included in the FAQ schema.
- **Reviews:** paste real reviews word for word into the `reviews` array in `components/Testimonials.tsx`.
- **Brand colours:** `tailwind.config.ts` (mirrored in `site.brand.colors`).

## Contact form endpoint

`components/ContactForm.tsx` → `// REPLACE WITH YOUR FORM ENDPOINT`

1. Create a free form at https://formspree.io and copy its endpoint (`https://formspree.io/f/xxxxxxx`).
2. In Vercel → Project → Settings → Environment Variables, add `NEXT_PUBLIC_FORM_ENDPOINT` with that URL (or put it in `.env.local` for local dev). Redeploy.

Until it's set, submitting the form opens the visitor's email app with the message pre-filled, addressed to `site.email`.

## Swap the logo

The logo is currently an SVG recreation (`components/Logo.tsx`, favicon in `app/icon.svg`).
To use the real logo: save a transparent PNG at `public/logo.png` (fits a 200×80 slot) and set `USE_PNG_LOGO = true` in `components/Logo.tsx`.

## Swap the photos

Stock photos are in `public/images/` (credits in `public/images/CREDITS.md`). Replace the files with real studio photos and keep the same filenames, or update the `src` in `components/Hero.tsx` and `components/Story.tsx`. Keep the hero under ~250 KB (about 1920×1080, JPG quality 60–70).

## Deploy to Vercel

1. Push this repo to GitHub.
2. At https://vercel.com/new, import the repo. The framework is auto-detected as Next.js, so no settings are needed.
3. Add `NEXT_PUBLIC_FORM_ENDPOINT` (see above), then click Deploy.
4. Add the custom domain under Project → Settings → Domains, and update `url` in `lib/site.ts` to match.
