# Needs confirmation

Every fact lives in `lib/site.ts`. **An empty value never renders**, so nothing below shows as "TBD" on the live site. It's simply missing until you fill it in.
Items marked **⛔ launch blocker** are shown on the site *right now* from values in the brief, and are wrong-or-risky if unconfirmed.

## ⛔ Launch blockers (rendered now, must be verified)

- [ ] **Credentials: "Registered Massage Therapist, CMMOTA #5195".** This appears in the hero, Meet Nya, About, every location H1 and every page title. Massage therapy isn't regulated in Alberta, so "RMT" is an association designation. Confirm the association name and number against her certificate. If it's wrong, the whole site's headline claim is wrong.
- [ ] **Direct billing (`directBilling: true`).** It's the biggest lever, and it's on every page. Confirm she can direct bill *from both locations*.
- [ ] **First-visit offer: "Sessions start at $57".** Shown on the homepage, every service page and the Calgary page. Advertised prices have to be honoured, so confirm the exact offer and price. Set `firstVisit.fromPrice: null` to hide it.
- [ ] **Calgary prices (`services[].prices`).** "From $X" and the 60-minute price on each service page come from the brief's table. Confirm they're current.
- [ ] **"Late arrivals are charged the full session fee."** It's in the FAQ and Terms. The brief gave this as a note, not verbatim policy text. Confirm the wording.
- [ ] **Old bortown.ca URLs.** bortown.ca couldn't be crawled from the build environment (blocked). Only the six URLs in the brief are mapped; everything else falls through to the homepage. Get the full list (Search Console → Indexing → Pages, or Screaming Frog on bortown.ca) and add each to `legacyPaths` in `next.config.ts`.

## Business facts (hidden until filled)

| Field in `lib/site.ts` | What it unlocks |
|---|---|
| `email` | Email in footer, contact page, schema. Must be on jongleimassage.ca |
| `yearsExperience` | "with X years of experience" in Meet Nya + About (sources say 8 and 15) |
| `locations[calgary].address`, `postal` | Calgary address everywhere, map embed, `streetAddress` in schema. **Google needs a street address for the Calgary business schema to be complete.** Three versions exist; use the exact Google Business Profile version |
| `locations[*].hours` | Hours in hero, cards, footer, location pages, "Open now", `openingHoursSpecification`. Five versions exist for Lethbridge; must match GBP exactly, including holiday hours |
| `locations[*].geo` | `geo` in schema |
| `locations[lethbridge].bookingUrl` | Lethbridge Book buttons (currently "Call to book") and Lethbridge price link |
| `locations[*].gbpUrl` | `sameAs` in schema; review badge becomes a link |
| `locations[*].reviewUrl` | `/review` and `/review/<city>` short links (both 404 until set) |
| `locations[calgary].googleReviewCount` | Calgary review badge |
| `locations[*].neighbourhoods / landmarks / parking / transit / travelTimes` | **Real local content on the location pages.** Without it the two location pages are thin and too similar. This is the main thing holding back city rankings |
| `locations[lethbridge].active` | Set `false` if Lethbridge has closed. Removes page, nav, card, schema and sitemap entry |
| `social.facebook / instagram` | Footer links + `sameAs` |
| `insurers` | Named insurer list (homepage, location pages, contact) + insurer names in the direct-billing FAQ |
| `giftCards.url` | Gift Card buttons in header/hero/CTAs **and** the `/gift-cards` page (404 until set) |
| `giftCards.neverExpire`, `giftCards.delivery` | Those answers on `/gift-cards` |
| `analytics.ga4Id` | GA4 + click tracking. **Set this before launch, or there are no numbers to report** |
| `NEXT_PUBLIC_FORM_ENDPOINT` (Vercel env var) | Contact form on `/contact` (hidden until set) |
| `/public/logo.svg` | Real logo replaces the drawn SVG mark automatically |
| `/public/images/*.webp` | Real photos replace the brand-colour blocks automatically (filenames in `site.images`) |
| `components/Testimonials.tsx` → `testimonials` | Dylan M., Tom P., Leah J., Kylie E., Pete T.: exact words, with permission |

## Copy to confirm with Nya

- [ ] **"This is for you if…" list (`site.forYouIf`).** It's the highest-leverage copy on the homepage. Her real client base decides it.
- [ ] **About story: the Bor → Jonglei connection.** Her text says she named the practice after Bor. The new name is Jonglei (the state; Bor is its capital). The site says "named in honour of Bor" without asserting the state/capital link. Get her preferred wording.
- [ ] **Her mission text uses "to heal" and mentions "trauma".** It's kept verbatim on About because it's her voice. Check it against her association's advertising standards, which usually bar therapeutic claims outside scope.
- [ ] **FAQ: "Can I bring my children?"** A generic "call first" answer is used. Get her actual policy.
- [ ] **FAQ: "What should I wear?"** It describes standard draping. Confirm it matches her practice.
- [ ] **Seniors rates.** The services pages say first-visit and seniors rates exist. Confirm both still run.
- [ ] **Privacy policy and Terms.** These were written to describe what this site actually does. Have them reviewed before launch.
