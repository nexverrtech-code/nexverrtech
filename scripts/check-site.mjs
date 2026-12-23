/**
 * Audits dist/ the way a crawler would. Part of `npm run build`: any problem
 * fails the build. Warnings are printed but do not.
 */
import { readdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'dist');
const problems = [];
const warnings = [];
const fail = (message) => problems.push(message);
const warn = (message) => warnings.push(message);

const decode = (text) =>
  text
    .replace(/<!--.*?-->/gs, '')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
const squash = (text) => decode(text).replace(/\s+/g, ' ').trim();

const files = (await readdir(dist, { recursive: true })).filter((file) => file.endsWith('.html'));
const pages = new Map();
for (const file of files) {
  const name = relative('.', file).split(sep).join('/').replace(/\.html$/, '');
  pages.set(name === 'index' ? '/' : `/${name}`, await readFile(join(dist, file), 'utf8'));
}

const seen = { title: new Map(), description: new Map(), h1: new Map() };
const linkedTo = new Set();
const nodeIds = new Set();
const nodeRefs = [];

for (const [route, html] of pages) {
  const isError = route === '/404';
  const [head, body = ''] = html.split('</head>');
  const pick = (pattern) => head.match(pattern)?.[1];
  const title = pick(/<title>([^<]*)<\/title>/);
  const description = pick(/<meta name="description" content="([^"]*)"/);
  const canonical = pick(/<link rel="canonical" href="([^"]*)"/);
  const robots = pick(/<meta name="robots" content="([^"]*)"/);
  const card = pick(/<meta property="og:image" content="([^"]*)"/);
  const h1s = [...body.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map(([, text]) => squash(text.replace(/<[^>]+>/g, '')));
  const text = squash(body.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' '));

  if (!title) fail(`${route}: no title`);
  if (!description) fail(`${route}: no description`);
  if (h1s.length !== 1) fail(`${route}: ${h1s.length} h1 elements`);
  if (/<template|class="[^"]*nx-draw/.test(body)) fail(`${route}: rendered a loading state instead of content`);
  if (isError) {
    if (!robots?.includes('noindex')) fail('404 page is indexable');
  } else {
    if (robots?.includes('noindex')) fail(`${route}: noindex`);
    if (!canonical?.startsWith('https://') || new URL(canonical).pathname !== route) fail(`${route}: canonical is ${canonical}`);
    if (text.split(' ').length < 200) fail(`${route}: only ${text.split(' ').length} words in the HTML`);
    for (const [kind, value] of [['title', title], ['description', description], ['h1', h1s[0]]]) {
      if (seen[kind].has(value)) fail(`${route}: same ${kind} as ${seen[kind].get(value)}`);
      seen[kind].set(value, route);
    }
    if (decode(title ?? '').length > 65) warn(`${route}: title is ${decode(title).length} characters`);
    const length = decode(description ?? '').length;
    if (length > 170 || length < 90) warn(`${route}: description is ${length} characters`);
  }
  if (!card || !existsSync(join(dist, new URL(card).pathname))) fail(`${route}: social card missing. Run npm run og`);

  // Heading order: no skipped levels.
  let level = 0;
  for (const [, next] of body.matchAll(/<h([1-6])[\s>]/g)) {
    if (Number(next) > level + 1 && level > 0) warn(`${route}: h${level} is followed by h${next}`);
    level = Number(next);
  }

  // Structured data: valid, resolvable, and matching what is on the page.
  const types = new Set();
  for (const [, json] of head.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    let block;
    try {
      block = JSON.parse(json);
    } catch {
      fail(`${route}: JSON-LD does not parse`);
      continue;
    }
    [block['@type']].flat().forEach((type) => types.add(type));
    if (block['@id']) nodeIds.add(block['@id']);
    JSON.stringify(block, (key, value) => {
      if (value && typeof value === 'object' && value['@id'] && value !== block) nodeRefs.push([route, value['@id']]);
      return value;
    });
    if (block['@type'] === 'FAQPage') {
      for (const item of block.mainEntity) {
        if (!text.includes(squash(item.name)) || !text.includes(squash(item.acceptedAnswer.text))) {
          fail(`${route}: FAQ schema not visible on the page: ${item.name}`);
        }
      }
    }
    for (const claim of ['aggregateRating', 'review', 'award', 'streetAddress']) {
      if (json.includes(`"${claim}"`)) fail(`${route}: schema contains ${claim}, which must be verified first`);
    }
  }
  // Answer pages open with a short, quotable answer.
  if (/^\/(services|solutions|locations|blog)\/./.test(route) && !types.has('FAQPage')) fail(`${route}: no question-and-answer content`);
  const answer = body.match(/data-answer[^>]*>([\s\S]*?)<\/p>/)?.[1];
  if (/^\/(services|solutions)\/./.test(route) && !answer) fail(`${route}: no direct answer near the top`);
  if (answer) {
    const words = squash(answer.replace(/<[^>]+>/g, '')).split(' ').length;
    if (words < 20 || words > 75) warn(`${route}: direct answer is ${words} words`);
  }
  if (!isError && !types.has('WebPage') && ![...types].some((type) => /Page$/.test(type))) fail(`${route}: no WebPage schema`);
  if (!isError && route !== '/' && !types.has('BreadcrumbList')) fail(`${route}: no breadcrumb schema`);

  // Links and images.
  for (const [, href] of body.matchAll(/<a [^>]*?href="([^"]*)"/g)) {
    if (/^(https?:|mailto:|tel:)/.test(href)) {
      if (href.startsWith('http:')) fail(`${route}: insecure link ${href}`);
      continue;
    }
    const [path, hash] = decode(href).split('#');
    const target = path || route;
    linkedTo.add(target);
    if (!pages.has(target)) fail(`${route}: broken link to ${href}`);
    else if (hash && !pages.get(target).includes(`id="${hash}"`)) fail(`${route}: ${href} points at a missing anchor`);
  }
  for (const [tag] of body.matchAll(/<img [^>]*>/g)) {
    if (!/ alt="/.test(tag)) fail(`${route}: image without alt ${tag.slice(0, 90)}`);
    if (!/ width="/.test(tag) || !/ height="/.test(tag)) fail(`${route}: image without dimensions ${tag.slice(0, 90)}`);
  }
  for (const [, list] of body.matchAll(/ srcset="([^"]*)"/gi)) {
    for (const source of list.split(',')) {
      const file = source.trim().split(' ')[0];
      if (file.startsWith('/') && !existsSync(join(dist, file))) fail(`${route}: missing image ${file}`);
    }
  }
}

for (const [route, id] of nodeRefs) {
  if (!nodeIds.has(id)) fail(`${route}: schema refers to ${id}, which no page defines`);
}
for (const route of pages.keys()) {
  if (route !== '/404' && !linkedTo.has(route)) fail(`${route}: orphan page, nothing links to it`);
}

/* ------------------------------------------------- sitemap, robots, redirects */

const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8');
const listed = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname));
for (const route of pages.keys()) if (route !== '/404' && !listed.has(route)) fail(`${route}: missing from sitemap`);
for (const route of listed) if (!pages.has(route)) fail(`sitemap lists ${route}, which does not exist`);
for (const [, url] of sitemap.matchAll(/<image:loc>([^<]+)</g)) {
  if (!existsSync(join(dist, new URL(url).pathname))) fail(`sitemap image missing: ${url}`);
}
const robotsTxt = await readFile(join(dist, 'robots.txt'), 'utf8');
if (!robotsTxt.includes('Sitemap: https://')) fail('robots.txt has no sitemap line');
if (/^Disallow: \/\s*$/m.test(robotsTxt)) fail('robots.txt blocks the whole site');

const guide = await readFile(join(dist, 'llms.txt'), 'utf8');
for (const [, url] of guide.matchAll(/\]\((https:[^)]+)\)/g)) {
  if (!pages.has(new URL(url).pathname)) fail(`llms.txt lists ${url}, which does not exist`);
}
for (const route of pages.keys()) {
  if (/^\/(services|solutions|locations|projects|blog)\/./.test(route) && !guide.includes(`${route})`)) fail(`${route}: missing from llms.txt`);
}

const webManifest = JSON.parse(await readFile(join(dist, 'manifest.webmanifest'), 'utf8'));
for (const src of ['/favicon.ico', ...webManifest.icons.map((icon) => icon.src)]) {
  if (!existsSync(join(dist, src))) fail(`icon missing: ${src}`);
}

const [, indexNowKey] = (await readFile(join(dist, '../scripts/indexnow.mjs'), 'utf8')).match(/KEY = '(\w+)'/) ?? [];
const keyFile = join(dist, `${indexNowKey}.txt`);
if (!existsSync(keyFile) || (await readFile(keyFile, 'utf8')).trim() !== indexNowKey) fail('IndexNow key file is missing or does not match');

// Name and contact details must be identical wherever they are published.
const phones = new Set([...pages.values()].flatMap((html) => [...html.matchAll(/"telephone":"([^"]+)"/g)].map(([, phone]) => phone)));
if (phones.size > 1) fail(`schema publishes different phone numbers: ${[...phones].join(', ')}`);

for (const line of (await readFile(join(dist, '_redirects'), 'utf8')).split('\n')) {
  const [from, to] = line.trim().split(/\s+/);
  if (!from || from.startsWith('#')) continue;
  if (pages.has(from)) fail(`redirect from ${from} hides a real page`);
  if (!to.includes(':') && !pages.has(to)) fail(`redirect ${from} leads to ${to}, which does not exist`);
}

// Header rules also apply to 404s. A stored "not found" for a script blanks the page.
if (/^\/assets\/\*(\.js|\.css)?\s*\n(\s+.*\n)*?\s+Cache-Control:.*immutable/m.test(await readFile(join(dist, '_headers'), 'utf8'))) {
  fail('_headers stores missing scripts for a year. Keep immutable to fonts only');
}

/* ------------------------------------------------------------------- secrets */

const bundles = (await readdir(join(dist, 'assets'))).filter((file) => file.endsWith('.js'));
for (const file of bundles) {
  const code = await readFile(join(dist, 'assets', file), 'utf8');
  if (/\bre_[A-Za-z0-9_]{16,}|sk_live_|AIza[0-9A-Za-z_-]{30,}|-----BEGIN|RESEND_API_KEY/.test(code)) fail(`assets/${file}: looks like it contains a secret`);
}

for (const message of warnings) console.log(`  warn  ${message}`);
for (const message of problems) console.log(`  FAIL  ${message}`);
console.log(`Checked ${pages.size} pages: ${problems.length} problems, ${warnings.length} warnings`);
process.exit(problems.length > 0 ? 1 : 0);
