/**
 * Static rendering. Runs after the client and server bundles are built.
 *
 * Writes one complete HTML file per route (real headings, copy and links, not
 * only metadata), then the sitemap with image entries, robots.txt, llms.txt and 404.html.
 * Pages are flat files (`services/erp-systems.html`), which Cloudflare, Vercel
 * and `vite preview` all serve at the same slash-free URL the canonical uses.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const server = join(root, 'dist-ssr');

const app = await import(pathToFileURL(join(server, 'entry-server.js')).href);
const { siteConfig, verificationConfig, contactConfig, enquiryConfig } = app;
const origin = siteConfig.url;

if (!/^https:\/\/[^/]+$/.test(origin)) {
  throw new Error(`VITE_SITE_URL must be an https origin with no trailing slash. Got: ${origin}`);
}

const attr = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const absolute = (path) => (path === '/' ? `${origin}/` : `${origin}${path}`);

const template = await readFile(join(dist, 'index.html'), 'utf8');
const manifest = JSON.parse(await readFile(join(dist, '.vite/manifest.json'), 'utf8'));

const [beforeSeo, rest] = template.split('<!-- nx-seo:start -->');
const [, afterSeo] = rest.split('<!-- nx-seo:end -->');
const [head, tail] = afterSeo.split('<!-- nx-app -->');
if (!tail) throw new Error('index.html lost one of its markers: nx-seo:start, nx-seo:end, nx-app.');

/* ----------------------------------------------------------------- preloads */

const fonts = Object.values(manifest)
  .map((entry) => entry.file)
  .concat(Object.values(manifest).flatMap((entry) => entry.assets ?? []))
  .filter((file, index, all) => /(plus-jakarta|inter)[^/]*\.woff2$/.test(file) && all.indexOf(file) === index);

/** The page's chunk and everything it imports statically. */
function chunksFor(source) {
  const files = new Set();
  const visit = (key) => {
    const entry = manifest[key];
    if (!entry || files.has(entry.file)) return;
    files.add(entry.file);
    entry.imports?.forEach(visit);
  };
  visit(source);
  return [...files];
}

const linked = new Set([...template.matchAll(/(?:src|href)="\/(assets\/[^"]+\.js)"/g)].map(([, file]) => file));

const preloads = (path) =>
  [
    ...fonts.map((file) => `<link rel="preload" href="/${file}" as="font" type="font/woff2" crossorigin />`),
    ...chunksFor(app.pageSource(path))
      .filter((file) => !linked.has(file))
      .map((file) => `<link rel="modulepreload" href="/${file}" crossorigin />`),
  ].join('\n    ');

/* --------------------------------------------------------------------- head */

function headTags(route) {
  const url = attr(absolute(route.path));
  const image = attr(`${origin}${route.image ?? siteConfig.ogImage}`);
  const title = attr(route.title);
  const description = attr(route.description);
  const meta = (kind, key, content) => `<meta ${kind}="${key}" content="${content}" />`;

  return [
    `<title>${title}</title>`,
    meta('name', 'description', description),
    meta('name', 'robots', route.noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'),
    ...(route.noIndex ? [] : [`<link rel="canonical" href="${url}" />`]),
    meta('property', 'og:site_name', attr(siteConfig.name)),
    meta('property', 'og:locale', 'en_IN'),
    meta('property', 'og:type', route.type ?? 'website'),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    ...(route.noIndex ? [] : [meta('property', 'og:url', url)]),
    meta('property', 'og:image', image),
    meta('property', 'og:image:width', 1200),
    meta('property', 'og:image:height', 630),
    meta('property', 'og:image:alt', title),
    ...(route.publishedTime
      ? [
          meta('property', 'article:published_time', route.publishedTime),
          meta('property', 'article:modified_time', route.modifiedTime ?? route.publishedTime),
        ]
      : []),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', title),
    meta('name', 'twitter:description', description),
    meta('name', 'twitter:image', image),
    ...(verificationConfig.google ? [meta('name', 'google-site-verification', attr(verificationConfig.google))] : []),
    ...(verificationConfig.bing ? [meta('name', 'msvalidate.01', attr(verificationConfig.bing))] : []),
    ...(route.schema ?? []).map(
      (block) =>
        `<script type="application/ld+json" data-nx-seo>${JSON.stringify(block).replace(/</g, '\\u003c')}</script>`,
    ),
  ].join('\n    ');
}

async function document(route) {
  const html = await app.render(route.path);
  return `${beforeSeo}${headTags(route)}\n    ${preloads(route.path)}${head.replace('id="root"', `id="root" data-page="${app.pageSource(route.path)}"`)}${html}${tail}`;
}

/* -------------------------------------------------------------------- pages */

const routes = app.indexableRoutes();
const paths = routes.map((route) => route.path);
const repeated = paths.find((path, index) => paths.indexOf(path) !== index);
if (repeated) throw new Error(`Two routes share the path ${repeated}.`);

const pages = new Map();
await Promise.all(
  routes.map(async (route) => {
    const target = route.path === '/' ? join(dist, 'index.html') : join(dist, `${route.path}.html`);
    const html = await document(route);
    pages.set(route.path, html);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, html);
  }),
);
await writeFile(join(dist, '404.html'), await document(app.notFoundSeo));

/* ------------------------------------------------------------------ sitemap */

/** Content images on a page, largest rendition, first ten, without decoration. */
function imagesOn(html) {
  const found = new Set();
  for (const [tag] of html.matchAll(/<img [^>]*>/g)) {
    if (/alt=""/.test(tag)) continue;
    const src = tag.match(/ src="(\/projects\/[^"]+)"/)?.[1];
    if (src) found.add(src.replace(/desktop-\d+/, 'desktop-1280').replace(/mobile-\d+/, 'mobile-480'));
  }
  return [...found].slice(0, 12);
}

const urls = routes.map((route) => {
  const images = imagesOn(pages.get(route.path))
    .map((src) => `<image:image><image:loc>${origin}${src}</image:loc></image:image>`)
    .join('');
  return `  <url><loc>${attr(absolute(route.path))}</loc><lastmod>${route.lastmod}</lastmod>${images}</url>`;
});

await writeFile(
  join(dist, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
    `${urls.join('\n')}\n</urlset>\n`,
);
await writeFile(
  join(dist, 'robots.txt'),
  `# Search engines and AI assistants are welcome to read and cite this site.
User-agent: *
User-agent: GPTBot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: ClaudeBot
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Google-Extended
User-agent: Applebot-Extended
Allow: /
Disallow: /api/

Sitemap: ${origin}/sitemap.xml
`,
);

/* ----------------------------------------------------------------- llms.txt */

/** A plain-text guide to the site for AI assistants: https://llmstxt.org */
const { founder, generalFaqs } = app;
const section = (heading, prefix) =>
  `## ${heading}\n\n${routes
    .filter((route) => route.path.startsWith(prefix))
    .map((route) => `- [${route.breadcrumbs.at(-1).name}](${absolute(route.path)}): ${route.description}`)
    .join('\n')}`;
await writeFile(
  join(dist, 'llms.txt'),
  `# ${siteConfig.name}

> ${siteConfig.description}

- Based in: ${siteConfig.location} (one office)
- Founder: ${founder.name}
- Serves: Erode district in person; the rest of Tamil Nadu and India remotely
- Website: ${origin}/
- Contact: ${absolute('/contact')}
${[
    contactConfig.isPhoneConfigured && `- Phone: ${contactConfig.phone}\n`,
    contactConfig.isEmailConfigured && `- Email: ${contactConfig.email}\n`,
  ]
    .filter(Boolean)
    .join('')}
Projects credited to the founder's portfolio are not claimed as company engagements. Each
project page states its credit.

## Key facts

${generalFaqs.map((faq) => `- **${faq.question}** ${faq.answer}`).join('\n')}

${[
  section('Services', '/services/'),
  section('Industries', '/solutions/'),
  section('Areas served', '/locations/'),
  section('Projects', '/projects/'),
  section('Guides', '/blog/'),
].join('\n\n')}
`,
);

await rm(join(dist, '.vite'), { recursive: true, force: true });
await rm(server, { recursive: true, force: true });

console.log(`Rendered ${routes.length} pages, 404.html, sitemap.xml, robots.txt and llms.txt for ${origin}`);
if (!enquiryConfig.isEnabled && !contactConfig.isWhatsAppConfigured && !contactConfig.isEmailConfigured) {
  console.warn('\nWARNING: no contact channel is configured, so the enquiry form cannot send. See .env.example.\n');
}
process.exit(0);
