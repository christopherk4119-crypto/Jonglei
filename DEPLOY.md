# Deploying jongleimassage.ca

`site.domain` in `lib/site.ts` (`https://jongleimassage.ca`) is the single source of truth. Every canonical, sitemap entry, robots line, schema `@id`/`url` and Open Graph URL is built from it.
`npm run build` runs `scripts/check-domain.ts` afterwards and **fails the build** if the output contains `localhost`, `.vercel.app`, `bortown.ca`, or a missing/relative/off-host canonical.

## 1. Production branch
Vercel → Project → Settings → Git → **Production Branch** must be the branch you push to. A push to any other branch only makes a preview and never reaches the live domain.

## 2. Domains (Vercel → Settings → Domains)

| Domain | How to add it |
|---|---|
| `jongleimassage.ca` | Primary, assigned to Production |
| `www.jongleimassage.ca` | **Redirect to `jongleimassage.ca`**, status **301** (`next.config.ts` has a backup rule too) |
| `bortown.ca` and `www.bortown.ca` | Assign to **Production as normal domains. Do NOT use Vercel's "Redirect to another domain".** |

> ⚠ Why bortown.ca must *not* be a Vercel redirect domain: Vercel's domain redirect fires before `next.config.ts`, so it would send `bortown.ca/terms-of-service/` to `jongleimassage.ca/terms-of-service/` (a 404 on the new site). Serving bortown.ca from the project lets the host-based rules in `next.config.ts` map each old path to its new one in a **single 301**.

## 3. DNS at the registrar
Point **both** domains at Vercel exactly as the Domains screen instructs (A record `76.76.21.21` for the apex and a CNAME for `www`, or Vercel nameservers). Lower the TTL a day ahead if you can.

## 4. Wait for SSL
Vercel issues certificates automatically. You're not ready until HTTPS works on all four hostnames.

## 5. Verify on the LIVE domain, not a preview

```bash
curl -sI https://jongleimassage.ca/ | head -1
```
```bash
curl -s https://jongleimassage.ca/robots.txt
```
```bash
curl -s https://jongleimassage.ca/sitemap.xml | head -20
```
```bash
curl -s https://jongleimassage.ca/ | grep -o '<link rel="canonical"[^>]*>'
```
```bash
curl -sI https://bortown.ca/about/ | grep -iE '^(HTTP|location)'
```
```bash
curl -sI https://www.jongleimassage.ca/ | grep -iE '^(HTTP|location)'
```

Expect:
- robots.txt: one `Sitemap: https://jongleimassage.ca/sitemap.xml` line, no `Host:`
- sitemap.xml: every `<loc>` starts with `https://jongleimassage.ca/`
- canonical: `https://jongleimassage.ca`
- `bortown.ca/about/` → **301** → `https://jongleimassage.ca/about` (not 302, not 404, one hop)
- `www.jongleimassage.ca` → **301** → bare domain

## 6. Only then
Follow `SEO-CHECKLIST.md` (Search Console, Change of Address, Bing, IndexNow). Requesting indexing before step 5 passes makes Google re-read the old version.

## Environment variables (Vercel → Settings → Environment Variables)
- `NEXT_PUBLIC_FORM_ENDPOINT`: Formspree endpoint. The contact form is hidden until it's set.
