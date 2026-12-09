/**
 * Tell Bing (and other IndexNow engines) which URLs changed. Bing also feeds ChatGPT search.
 *   npm run indexnow            → submit every URL in the sitemap
 *   npm run indexnow -- /massage-calgary /services   → submit just these paths
 * Only run AFTER the deploy is live on the real domain (see SEO-CHECKLIST.md).
 */
import { site, abs } from "../lib/site";
import { routes } from "../lib/routes";

async function main() {
  const args = process.argv.slice(2).filter((a) => a.startsWith("/"));
  const urlList = (args.length ? args : routes().map((r) => r.path)).map((p) => abs(p));
  const host = new URL(site.domain).hostname;

  // Make sure the key file is live first, or IndexNow rejects the submission.
  const keyLocation = `${site.domain}/${site.indexNowKey}.txt`;
  const check = await fetch(keyLocation).catch(() => null);
  if (!check?.ok || (await check.text()).trim() !== site.indexNowKey) {
    console.error(`Key file not live at ${keyLocation}. Deploy first, then run this again.`);
    process.exit(1);
  }

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key: site.indexNowKey, keyLocation, urlList }),
  });
  console.log(`IndexNow: HTTP ${res.status} for ${urlList.length} URL(s)`);
  if (res.status >= 300) {
    console.log(await res.text());
    process.exit(1);
  }
}
main();
