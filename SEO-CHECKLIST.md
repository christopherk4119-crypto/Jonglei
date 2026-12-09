# Launch-day SEO checklist

Do these **in order**, and only after `DEPLOY.md` step 5 passes on the live domain.

- [ ] **1. Confirm it's live on the real domain.** Open a page you changed and see the change. Check `https://jongleimassage.ca/robots.txt` and `/sitemap.xml` show the right host and dates. *Never request indexing before this passes.* Google re-reads the old version and the validation clock restarts.
- [ ] **2. Google Search Console.** Add `jongleimassage.ca` as a Domain property (DNS verification covers www and non-www), or add both URL-prefix properties. Submit `https://jongleimassage.ca/sitemap.xml`.
- [ ] **3. Change of Address.** In the **bortown.ca** property: Settings → Change of Address → `jongleimassage.ca`. This is the formal signal that carries her history over. It requires the bortown.ca redirects to be live and verified first.
- [ ] **4. Request indexing.** URL Inspection → Request indexing for the key pages (about 10 a day): `/`, `/massage-calgary`, `/massage-lethbridge`, `/services`, then the five service pages.
- [ ] **5. Bing Webmaster Tools.** Add the site (you can import it from Search Console), submit the sitemap, run Site Scan.
- [ ] **6. IndexNow.** `npm run indexnow` submits every sitemap URL. After later changes, run `npm run indexnow -- /massage-calgary` with just the changed paths.

Then **leave it alone**. Re-requesting indexing daily does nothing.

## Same week (outside the website, bigger impact than anything above)

- [ ] **Google Business Profile, both locations.** Change the name to Jonglei Massage & Wellness. Set the website to `https://jongleimassage.ca/massage-<city>` and the booking link to that location's Vagaro page. Make sure hours, address and phone match `lib/site.ts` **character for character**. Put the GBP URLs into `gbpUrl`.
- [ ] **NAP cleanup.** Vagaro, Facebook, Instagram, and any directory listings (Yelp, RMT association directory) should all use the same name, address and phone as GBP.
- [ ] **Review links.** Put each location's Google "write a review" link in `reviewUrl`. `jongleimassage.ca/review` then works for cards, QR codes and follow-up texts. Calgary needs reviews most.
- [ ] **GA4.** Create the property, put the `G-…` ID in `analytics.ga4Id`, and mark `book_click`, `phone_click` and `generate_lead` as key events.

## Seasonal (promo banner)
Edit `promoBanners` in `lib/site.ts`. The banner switches on its own by date (pages refresh hourly). December and January 2027 are pre-loaded. Add next year's before December 2027.
