/**
 * Tells Bing and other IndexNow engines that pages changed: `npm run indexnow`.
 * Run after a deployment. It sends only the public addresses in the live sitemap.
 * The key is public by design; it proves control because the live site serves it.
 */
const KEY = 'a04da549b7c6cd4777fc4a9b450435d0';
const origin = (process.env.VITE_SITE_URL || 'https://nexverrtech.com').replace(/\/+$/, '');
const keyLocation = `${origin}/${KEY}.txt`;

const key = await fetch(keyLocation).then((response) => response.text());
if (key.trim() !== KEY) {
  console.error(`${keyLocation} does not serve the key yet. Deploy the new site first.`);
  process.exit(1);
}
const sitemap = await fetch(`${origin}/sitemap.xml`).then((response) => response.text());
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(origin).host, key: KEY, keyLocation, urlList }),
});
console.log(`Sent ${urlList.length} addresses. IndexNow answered ${response.status}.`);
process.exit(response.ok ? 0 : 1);
