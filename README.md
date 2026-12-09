# Jonglei Massage & Wellness: jongleimassage.ca

Next.js (App Router) + TypeScript + Tailwind, deployed on Vercel.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build + domain check (fails on bad canonicals/hosts)
npm run indexnow   # after a live deploy: ping Bing/IndexNow
```

## Where things live

| What | Where |
|---|---|
| **Every business fact** (name, phone, addresses, hours, prices, insurers, links, banner, GA4 ID) | `lib/site.ts` |
| Pages | `app/` → `/`, `/massage-[city]`, `/services`, `/services/[slug]`, `/about`, `/contact`, `/gift-cards`, `/privacy`, `/terms`, `/review` |
| Service page copy | `lib/serviceContent.ts` |
| FAQs | `lib/faq.ts` |
| Schema (JSON-LD) | `lib/schema.ts` |
| Route list → sitemap, IndexNow, checks | `lib/routes.ts` |
| Redirects from bortown.ca | `next.config.ts` |
| Testimonials (real only) | `components/Testimonials.tsx` |

**Rule:** an empty value in `lib/site.ts` means that thing doesn't render. Nothing shows as "TBD" on the live site.

Common edits:
- Calgary address: `locations[0].address` + `postal` (one file, two lines)
- Hours: `locations[n].hours`, e.g. `[{ days: ["Monday","Tuesday"], opens: "09:00", closes: "18:00" }]`
- Close Lethbridge: `locations[1].active = false`
- Photos: drop `.webp` files into `public/images/` using the names in `site.images`. They replace the brand-colour blocks automatically.
- Logo: drop `public/logo.svg`

See also: `NEEDS-CONFIRMATION.md` (what's missing), `DEPLOY.md` (domains, DNS, verification), `SEO-CHECKLIST.md` (launch-day steps).
