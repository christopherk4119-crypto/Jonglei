# Rebrand bortown.ca → Jonglei Massage & Wellness (WordPress + Elementor)

You are helping me update an EXISTING WordPress + Elementor website (bortown.ca). This is an UPDATE, not a redesign.

## 0. Ground rules (read first)

1. **Do not change the design.** Keep Thomas's layout, fonts, spacing, sections, animations and every gallery photo exactly as they are. The owner asked for this twice. Change only wording, business info, the logo, and the items listed below.
2. **Colours: don't touch them until I confirm.** The owner's two messages contradict each other ("update the colours" vs "I like the colours Thomas did"). Leave Elementor Global Colours unchanged until I say otherwise.
3. **Never invent facts.** Anything marked [CONFIRM] below is unconfirmed: leave that element out or hidden, and don't publish placeholder text like "TBD", "coming soon" or "[address]". If a fact is missing, the sentence goes, not a fake value.
4. **No medical claims.** Say "eases muscle tension" and "supports relaxation". Never say "treats", "cures", "heals" or "boosts immunity" (except inside the owner's own mission quote, which is kept as she wrote it; see section 7).
5. **The credential is exactly "Registered Massage Therapist".** Never write "Licensed RMT" or "licensed massage therapist": Alberta doesn't license massage therapy.
6. **Banned words:** journey, oasis, sanctuary, pamper, indulge, world-class, elevate, unparalleled.
7. **Never invent reviews, testimonials or star ratings.**
8. **The phone number is always written `(368) 886-1564`** and is always a tap-to-call link: `tel:+13688861564`.
9. **Back everything up before changing anything** (step 1).

## 1. Before touching anything

- [ ] Take a full backup (UpdraftPlus, or the host's backup): files and database. Download a copy.
- [ ] Export the list of every current URL on bortown.ca: Google Search Console → Indexing → Pages, plus the WordPress sitemap (`bortown.ca/sitemap_index.xml` or `/wp-sitemap.xml`). Save it as a spreadsheet. **Every one of these URLs must still work after the move.**
- [ ] Note the current page titles and meta descriptions (Yoast / Rank Math) for the main pages.
- [ ] Screenshot every page on desktop and phone, so we can prove the design didn't change.

## 2. Business facts (use exactly these)

| Field | Value |
|---|---|
| Business name | **Jonglei Massage & Wellness** |
| Short name | Jonglei |
| Previous name | Bor Town Massage & Wellness (mention only as "Formerly Bor Town Massage & Wellness", in the footer and on About) |
| Owner | Nyamiti "Nya" Diing |
| Title | Registered Massage Therapist |
| Association / number | CMMOTA #5195 [CONFIRM spelling and number against her certificate before publishing] |
| Website | https://jongleimassage.ca (no www) |
| Phone (both locations) | (368) 886-1564 → `tel:+13688861564` |
| Email | [CONFIRM: a new address on @jongleimassage.ca. Until then, don't show the old @bortown email unless I say so] |
| Years of experience | [CONFIRM: sources say both 8 and 15. Leave it out] |

### Locations: each gets its own address and its own booking link

**Calgary, AB**
- Address: [CONFIRM: three different versions exist. Use the exact version from the Calgary Google Business Profile. Until then, show just "Calgary, AB"]
- Booking link: https://www.vagaro.com/jongleimassageandwellness/book-now
- Hours: [CONFIRM: must match the Google Business Profile exactly]
- Prices: the standard prices in section 4

**Lethbridge, AB**
- Address: 249 12A Street North, Lethbridge, AB T1H 2J2
- Booking link: [CONFIRM: a separate Vagaro account. Until then, the Lethbridge button says "Call to book" and links to `tel:+13688861564`]
- Hours: [CONFIRM: five different versions exist. Must match the Google Business Profile exactly]
- Google reviews: 25 five-star reviews (show it as "25 Google reviews" with a link to the Google profile, not as a star rating widget built by us)
- Prices: **different from Calgary and unconfirmed.** Don't show Calgary prices as Lethbridge prices. Say "Lethbridge pricing differs. Call (368) 886-1564 for current prices."

### Payment, billing, policies
- Payment: Direct billing, Cash, Debit, E-transfer, Major credit cards
- Direct billing: available [CONFIRM which insurers, and that it works at BOTH locations. Don't list insurer names until confirmed]
- Cancellation (verbatim): "24 hours' notice is required for cancellations or rescheduling. Cancellations made with less than 24 hours' notice will be charged 50% of the session fee. Missed appointments without notice (no-shows) will be charged 100% of the session fee."
- Late arrival: "Late arrivals are charged the full session fee." [CONFIRM wording]
- First-visit offer ($57): **do NOT publish.** Unconfirmed. Remove it anywhere it appears.
- Gift cards: [CONFIRM the Vagaro gift card link. Hide gift card buttons until we have it]
- Social links (Facebook / Instagram): [CONFIRM the new handles. Update them or hide them; don't leave links pointing at old Bor Town profiles unless those profiles are being renamed]

## 3. Find and replace every trace of the old name

Search the WHOLE site, not just page text, for all of these spellings: `Bor Town`, `BorTown`, `Bortown`, `BOR TOWN`, `bor town`, `bortown.ca`, `@bortown`, plus the old email address.

Check every one of these places:
- [ ] Every page and post (Elementor editor and the Classic text widgets)
- [ ] Elementor → Templates → Theme Builder: **Header, Footer, Single, Archive, 404, Popups**
- [ ] Elementor → Site Settings → **Site Identity** (site name, description, logo, favicon)
- [ ] Settings → General → Site Title and Tagline
- [ ] Appearance → Menus (menu labels)
- [ ] Widgets and sidebars
- [ ] Forms: Elementor Form widget → Actions After Submit → Email (subject, "From name", "From email") and the success message
- [ ] Media Library: image **titles, alt text, captions and file names** for logos (rename "bortown-logo.png" style files by uploading new ones; do NOT rename or replace the gallery photos)
- [ ] SEO plugin (Yoast / Rank Math): every page's SEO title and meta description, plus Site name, Organization/LocalBusiness name, logo, social profiles, and the Open Graph / Twitter defaults
- [ ] Footer copyright line → "© 2026 Jonglei Massage & Wellness. Formerly Bor Town Massage & Wellness."
- [ ] Any embedded Google Map: point it at the correct Lethbridge address (and the Calgary one once confirmed)
- [ ] Any booking buttons: Calgary buttons → the Calgary Vagaro link; Lethbridge buttons → the Lethbridge link (or tel: until confirmed)
- [ ] Privacy policy and Terms pages: business name, website, contact details

Fastest safe method: the **Better Search Replace** plugin (run a dry run first) for `Bor Town Massage & Wellness` → `Jonglei Massage & Wellness`. Then manually check each spelling variant above. **Don't** use it for the domain; that's step 6.

## 4. Services and prices (Calgary)

Write prices as "from $X" in headlines and on cards. A full list of lengths and prices can go on the services page, as long as it's labelled **Calgary prices**.

| Service | 45 min | 60 min | 75 min | 90 min | 120 min | Card line |
|---|---|---|---|---|---|---|
| Swedish Relaxation Massage | — | $100 | $110 | $125 | $170 | From $100 |
| Therapeutic Massage | $80 | $105 | $120 | $135.75 | $180 | From $80 |
| Deep Tissue Massage | from $85 | from $110 | from $130 | from $145 | from $186.67 | From $85 |
| Hot Stone Massage | — | $120 | $145 | $155 | — | From $120 |
| Cupping Therapy | — | $115 | $125 | $140 | — | From $115 |

[CONFIRM that these prices are current before publishing.] Seniors rates also exist: mention them ("Seniors rates available, ask when you book") but don't list a price.

### One-line descriptions (for cards)
- **Swedish Relaxation Massage:** For unwinding. Gentle, flowing pressure when stress is the main thing you're carrying.
- **Therapeutic Massage:** For a specific problem area: a stiff neck, a sore low back, shoulders that won't let go.
- **Deep Tissue Massage:** For deep, stubborn tension and people who like firm pressure.
- **Hot Stone Massage:** For people who run cold, or want warmth to help tight muscles soften.
- **Cupping Therapy:** For tight, restricted areas. Suction lifts the tissue instead of pressing into it.

### Opening sentence for each service section/page
- Swedish: "Swedish massage is a full-body relaxation massage: long, flowing strokes at an unhurried pace, with light to medium pressure."
- Therapeutic: "Therapeutic massage is a focused massage that spends the session on the specific areas that are bothering you, like a stiff neck, sore lower back or tight shoulders."
- Deep tissue: "Deep tissue massage uses slow, firm pressure to work into the deeper layers of muscle, for tension that a lighter massage doesn't reach."
- Hot stone: "Hot stone massage combines hands-on massage with smooth, heated stones, so the warmth helps tight muscles soften as you're massaged."
- Cupping: "Cupping therapy uses cups that create gentle suction on the skin, lifting the tissue underneath instead of pressing into it."

## 5. Wording to use

- Voice: **first person, from Nya.** "I'm Nya, a Registered Massage Therapist." "When you book, you're booking with me." Never a corporate "we" for the business.
- Short, plain sentences. Headings in sentence case; buttons in Title Case ("Book Now", "Call to Book").
- Hero line (if the existing hero text needs replacing; keep the existing hero design): **"Jonglei Massage & Wellness: massage therapy in Calgary & Lethbridge."** Supporting line: "I'm Nya, a Registered Massage Therapist. Hands-on care for the tension you've been carrying."
- Buttons in the hero: "Book in Calgary" (Vagaro link) and "Call to Book" (tel link). Show "Direct billing available" near them.

### "This is for you if…" (only if the existing site has a section like this) [CONFIRM with Nya]
- You carry chronic tension in your back, neck or shoulders
- Your body aches from physical work, or from long hours at a desk or behind the wheel
- Stress has settled into your body and you can't shake it
- You want to move more easily and recover between workouts or busy weeks

### First visit (what to expect)
"We start with a short conversation about what's bothering you, your health history and the pressure you like. Then I leave the room while you get settled on the table. During the massage you can ask for more or less pressure at any time. Afterwards, I'll share a few simple tips for the next day or two."

## 6. About / story (her own words, keep them as they are)

> I founded Jonglei Massage & Wellness in memory of a legacy of courage and healing. I named my practice in honour of Bor, the South Sudanese town my father dedicated his life to defending. For me, it is more than a name. It represents unity, resilience, and the belief that true healing begins when pain is released with care and dignity.
>
> Through massage therapy, I carry this vision forward, creating a space where stress, tension and trauma can be lifted. Each session is guided by the belief that healing must be both physical and emotional: restoring balance with dignity, respect, and a human touch.

Mission (her words):
> My mission is simple: to heal. Many people carry stress, pain, and even unspoken trauma in their bodies, and too often it goes untouched. Through skilled hands and a caring presence, I create a space where that weight can be released. Every session is rooted in dignity, compassion, and cultural tradition, blending the wisdom of African practices with professional massage therapy.

[CONFIRM with Nya: (a) how she wants to explain the Bor → Jonglei name change (Jonglei is the state; Bor is its capital); (b) that she's OK with "to heal" and "trauma" under her association's advertising rules.]

Add one line on About: "Jonglei Massage & Wellness was formerly Bor Town Massage & Wellness. Same therapist, same care, now in Calgary and Lethbridge."

## 7. FAQ (use these answers)

- **What payment methods do you accept?** Direct billing, cash, debit, e-transfer and major credit cards.
- **Do you direct bill to insurance providers?** Yes, direct billing is available. Call (368) 886-1564 or ask when you book to check that your provider is covered.
- **Do I need to book an appointment in advance?** Yes, massage is by appointment. Booking ahead is the best way to get the day and time you want. You can see open times and book online any time.
- **What should I expect during my first massage?** (the "First visit" text in section 5)
- **What should I wear for my massage?** Wear something comfortable. You only undress to your comfort level, and you stay covered with a sheet the whole time except for the area being massaged. [CONFIRM]
- **Can I get a massage if I'm pregnant or have a health condition?** Often, yes, but tell me when you book and again at your intake. Depending on your situation, I may adjust the massage or ask you to check with your doctor first.
- **Can I bring my children to the clinic?** Please call (368) 886-1564 before your appointment so we can talk through what works for your visit. [CONFIRM her real policy]
- **What is your cancellation policy?** (the verbatim cancellation and late-arrival text in section 2)
- **Are Lethbridge prices the same as Calgary?** Lethbridge pricing is different. Call (368) 886-1564 for current Lethbridge prices.
- **How do I book in Calgary?** Book online any time at the Calgary booking page, or call (368) 886-1564.
- **How do I book in Lethbridge?** Call (368) 886-1564 (switch to the online link once it's confirmed).

## 8. Locations: one section or page each

If the site has room for pages, add two pages (copy the existing page design in Elementor; don't build a new look):
- `/massage-calgary/`: H1 "Registered Massage Therapist in Calgary". Calgary address (once confirmed), hours, booking link, services and prices, map.
- `/massage-lethbridge/`: H1 "Registered Massage Therapist in Lethbridge". 249 12A Street North, Lethbridge, AB T1H 2J2; hours; call-to-book or booking link; "25 Google reviews"; map.

Each page needs real local detail (neighbourhood, parking, nearby landmarks, transit) [CONFIRM with Nya]. Without it the two pages are thin and too similar to rank.

Add both to the main menu and the footer. The footer shows both locations with name, address and phone, written identically everywhere (NAP: name, address, phone).

## 9. Logo and favicon

- Replace the Bor Town logo with the Jonglei logo [CONFIRM: we need her actual logo file, SVG or a large PNG with a transparent background]. Put it in the same spot and at the same size as the old logo, so the header layout doesn't move.
- Elementor → Site Settings → Site Identity → Site Logo.
- Favicon / site icon: Settings → General (or Site Identity). A square 512×512 version of the mark.
- Image alt text: "Jonglei Massage & Wellness logo".

## 10. SEO: titles and descriptions (Yoast / Rank Math)

| Page | SEO title (≤ 60 characters) | Meta description (120–155 characters) |
|---|---|---|
| Home | Jonglei Massage & Wellness \| RMT Calgary & Lethbridge | Registered Massage Therapist in Calgary & Lethbridge. Swedish, deep tissue, hot stone & cupping. Direct billing available. Call (368) 886-1564. |
| Services | Massage Therapy Services & Prices \| Jonglei Massage | Swedish, therapeutic, deep tissue, hot stone massage and cupping with a Registered Massage Therapist in Calgary & Lethbridge. Direct billing available. |
| Calgary | Registered Massage Therapist Calgary \| Direct Billing | Registered Massage Therapist in Calgary. Swedish, deep tissue, hot stone & cupping from $80. Direct billing. Book online or call (368) 886-1564. |
| Lethbridge | Registered Massage Therapist Lethbridge \| Direct Billing | Registered Massage Therapist in Lethbridge at 249 12A Street North. Swedish, deep tissue, hot stone & cupping. Direct billing. Call (368) 886-1564. |
| About | About Nya Diing, RMT \| Jonglei Massage & Wellness | Meet Nya Diing, the Registered Massage Therapist behind Jonglei Massage & Wellness (formerly Bor Town) in Calgary and Lethbridge. |
| Contact | Contact & FAQ \| Jonglei Massage & Wellness | Book, call or ask a question. Payment, direct billing, cancellation policy and what to expect at your first massage. Call (368) 886-1564. |
| Swedish | Swedish Massage Calgary \| Relaxation Massage | Swedish relaxation massage in Calgary from $100 with a Registered Massage Therapist. Direct billing available. Book online or call (368) 886-1564. |
| Therapeutic | Therapeutic Massage Calgary \| Jonglei RMT | Therapeutic massage in Calgary for tight necks, backs and shoulders, from $80 with a Registered Massage Therapist. Direct billing. Call (368) 886-1564. |
| Deep tissue | Deep Tissue Massage Calgary \| Jonglei RMT | Deep tissue massage in Calgary from $85 for stubborn tension and knots, with a Registered Massage Therapist. Direct billing. Call (368) 886-1564. |
| Hot stone | Hot Stone Massage Calgary \| Jonglei RMT | Hot stone massage in Calgary from $120: heated stones plus hands-on massage with a Registered Massage Therapist. Direct billing. Call (368) 886-1564. |
| Cupping | Cupping Therapy Calgary \| Jonglei RMT | Cupping therapy in Calgary from $115 for tight, restricted muscles, with a Registered Massage Therapist. Direct billing. Call (368) 886-1564. |

**Don't change page URLs (slugs)** that already rank. Only add new pages. If a slug must change, add a 301 redirect from the old one (Rank Math → Redirections, or the Redirection plugin).

Structured data (Rank Math/Yoast Local SEO): Business type `HealthAndBeautyBusiness` (or `MassageTherapist` if offered). Name "Jonglei Massage & Wellness", one entry per location with its own address, phone and hours, `url` https://jongleimassage.ca. **No star-rating markup.**

## 11. Move the site to jongleimassage.ca (do this LAST, after the content is right)

1. [ ] Point jongleimassage.ca's DNS at the same host as bortown.ca (A record / CNAME per the host's instructions). Use the non-www version as the main one; www → non-www.
2. [ ] Install an SSL certificate for jongleimassage.ca and www.jongleimassage.ca. Wait until https works.
3. [ ] Settings → General: set **WordPress Address** and **Site Address** to `https://jongleimassage.ca`.
4. [ ] Better Search Replace: `https://bortown.ca` → `https://jongleimassage.ca`, then `https://www.bortown.ca` → `https://jongleimassage.ca`, then `http://bortown.ca` → `https://jongleimassage.ca`. Dry run first. Tick "all tables".
5. [ ] Elementor → Tools → **Replace URL**: old `https://bortown.ca` → new `https://jongleimassage.ca`. Then Elementor → Tools → **Regenerate CSS & Data**.
6. [ ] Settings → Permalinks → Save (flushes rewrite rules). Clear every cache (plugin, host, Cloudflare).
7. [ ] **Keep bortown.ca registered and pointing at the host.** Add a **301, path-preserving** redirect for the whole old domain, so `bortown.ca/anything` → `https://jongleimassage.ca/anything`. In `.htaccess` on the bortown.ca side:
   ```
   RewriteEngine On
   RewriteCond %{HTTP_HOST} ^(www\.)?bortown\.ca$ [NC]
   RewriteRule ^(.*)$ https://jongleimassage.ca/$1 [R=301,L]
   ```
   (Or the host's / registrar's domain redirect, **only if** it's a 301 and keeps the path. A "frame" or "masked" forward is wrong.)
8. [ ] Test every URL from the spreadsheet in step 1: each must go to the matching page on jongleimassage.ca in ONE 301 hop (check with httpstatus.io). No 404s, no redirect chains.
9. [ ] If the Calgary business has its own separate old website, 301 that to `https://jongleimassage.ca/massage-calgary/` too. [CONFIRM whether it exists]
10. [ ] **Keep bortown.ca renewed for at least 2 years.** If it lapses, the redirects and the rankings go with it.

## 12. Google and listings (to keep the rankings)

- [ ] Google Search Console: add and verify `https://jongleimassage.ca` (Domain property). Keep the bortown.ca property.
- [ ] In the **bortown.ca** property: Settings → **Change of Address** → jongleimassage.ca. (This only works once the 301s are live.)
- [ ] Submit the new sitemap: `https://jongleimassage.ca/sitemap_index.xml` (or `/wp-sitemap.xml`).
- [ ] Bing Webmaster Tools: import from Search Console and use its Site Move tool.
- [ ] **Google Business Profile, Lethbridge:** rename it to Jonglei Massage & Wellness, set the website to `https://jongleimassage.ca/massage-lethbridge/` and check the hours. Keep the profile; **don't create a new one** (that would lose the 25 reviews).
- [ ] **Google Business Profile, Calgary:** same. Website → `https://jongleimassage.ca/massage-calgary/`.
- [ ] Vagaro, Facebook, Instagram, directory listings (Yelp, Yellow Pages, association directory): update the name and website. NAP must match the site exactly.
- [ ] GA4: if analytics is installed, keep the same property and add the new domain. Otherwise install Site Kit or GA4 and track clicks on the Book and Call buttons.

## 13. Final check before telling the owner it's done

- [ ] Search the live site for "Bor Town" / "bortown": the only hits are the "Formerly Bor Town" lines.
- [ ] Design unchanged: compare against the screenshots from step 1, on desktop and phone.
- [ ] Every gallery photo still there.
- [ ] No "TBD", placeholder or [CONFIRM] text anywhere on the live site.
- [ ] Every Book button goes to the right location's booking link; every phone number is tap-to-call.
- [ ] Mobile: buttons are big enough to tap, and nothing scrolls sideways.
- [ ] Contact form sends to the right email, with the new business name in the subject.
- [ ] PageSpeed Insights (mobile) isn't worse than before.

## Still needed from Nya (nothing marked [CONFIRM] goes live without it)

1. Colours: keep Thomas's, or change them?
2. Jonglei logo file
3. Calgary street address and hours, exactly as on Google
4. Lethbridge hours (exactly as on Google) and the Lethbridge booking link
5. Lethbridge prices
6. New email address
7. Association name and number (CMMOTA #5195?)
8. Which insurers she direct bills, and whether that works at both locations
9. Is the $57 first-visit offer real? (Hidden until she says yes)
10. Gift card link
11. New Facebook / Instagram handles
12. Does Calgary have its own old website or Google profile?
13. Logins: WordPress admin, hosting, the bortown.ca registrar, the jongleimassage.ca registrar, Search Console, both Google Business Profiles
14. Real details for each location: parking, neighbourhood, landmarks
15. Testimonials she has permission to use, word for word (Dylan M., Tom P., Leah J., Kylie E., Pete T.)
