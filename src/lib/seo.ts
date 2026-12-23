import { founder } from '@/data/company';
import { contactConfig, siteConfig } from './config';

export interface Crumb {
  name: string;
  /** Path beginning with `/`. */
  path: string;
}

export interface SeoInput {
  title: string;
  description: string;
  /** Path beginning with `/`, e.g. `/services`. */
  path: string;
  /** Path under the site root, e.g. `/og/services-erp-systems.jpg`. */
  image?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
  /** JSON-LD blocks for this page. Must describe what the page actually shows. */
  schema?: object[];
  /** ISO dates, articles only. */
  publishedTime?: string;
  modifiedTime?: string;
}

/**
 * Minimal head manager. A dedicated head library would be another dependency
 * for something this small, so tags are written directly and marked
 * `data-nx-seo` so they can be reconciled on every route change.
 *
 * The same attribute is used by `scripts/prerender.mjs`, which bakes these tags
 * into the static HTML for each route. Reusing the marker means the build-time
 * tags are *replaced* here rather than duplicated once React takes over.
 */
const MANAGED = 'data-nx-seo';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    el.setAttribute(MANAGED, '');
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMeta(attr: 'name' | 'property', key: string) {
  document.head.querySelector(`meta[${attr}="${key}"]`)?.remove();
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    el.setAttribute(MANAGED, '');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/** Replaces every managed JSON-LD block with the ones this page declares. */
function applyJsonLd(blocks: object[]) {
  document.head
    .querySelectorAll(`script[type="application/ld+json"][${MANAGED}]`)
    .forEach((node) => node.remove());

  for (const block of blocks) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute(MANAGED, '');
    // Nothing user-supplied reaches this, but `<` is escaped anyway so a stray
    // value can never close the script tag early.
    script.textContent = JSON.stringify(block).replace(/</g, '\\u003c');
    document.head.appendChild(script);
  }
}

export function applySeo({
  title,
  description,
  path,
  image,
  type = 'website',
  noIndex,
  schema,
  publishedTime,
  modifiedTime,
}: SeoInput) {
  const url = absoluteUrl(path);
  const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href;
  // The static HTML already carries this page's tags. Nothing to rewrite.
  if (canonical === url && document.head.querySelector(`script[${MANAGED}]`)) return;

  const ogImage = `${siteConfig.url}${image ?? siteConfig.ogImage}`;

  document.title = title;

  upsertMeta('name', 'description', description);
  upsertMeta(
    'name',
    'robots',
    noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large',
  );
  if (noIndex) document.head.querySelector('link[rel="canonical"]')?.remove();
  else upsertLink('canonical', url);

  upsertMeta('property', 'og:site_name', siteConfig.name);
  upsertMeta('property', 'og:locale', 'en_IN');
  upsertMeta('property', 'og:type', type);
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:url', url);
  upsertMeta('property', 'og:image', ogImage);
  upsertMeta('property', 'og:image:alt', title);

  if (type === 'article' && publishedTime) {
    upsertMeta('property', 'article:published_time', publishedTime);
    upsertMeta('property', 'article:modified_time', modifiedTime ?? publishedTime);
  } else {
    removeMeta('property', 'article:published_time');
    removeMeta('property', 'article:modified_time');
  }

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', ogImage);

  applyJsonLd(schema ?? []);
}

/** Absolute, canonical URL for an in-site path. No trailing slash except root. */
export function absoluteUrl(path: string): string {
  if (path === '/') return `${siteConfig.url}/`;
  return `${siteConfig.url}${path.replace(/\/+$/, '')}`;
}

/* --------------------------------------------------------------- schema.org */

/** Stable node ids, so every block can point at the same company and site. */
export const ORGANIZATION_ID = `${siteConfig.url}/#organization`;
export const WEBSITE_ID = `${siteConfig.url}/#website`;
const FOUNDER_ID = `${siteConfig.url}/about#founder`;

const context = { '@context': 'https://schema.org' };
/** Named as well as linked: many crawlers read one page and never follow the id. */
const ORG_REF = { '@type': 'Organization', '@id': ORGANIZATION_ID, name: siteConfig.name, url: `${siteConfig.url}/` };

const AREA_SERVED = [
  { '@type': 'AdministrativeArea', name: 'Erode district' },
  { '@type': 'State', name: 'Tamil Nadu' },
  { '@type': 'Country', name: 'India' },
];

export function founderJsonLd() {
  return {
    ...context,
    '@type': 'Person',
    '@id': FOUNDER_ID,
    name: founder.name,
    jobTitle: founder.role,
    worksFor: ORG_REF,
    url: absoluteUrl('/about'),
    sameAs: founder.links.map((link) => link.url),
  };
}

/**
 * The company. `ProfessionalService` is the LocalBusiness type for a services
 * firm with one place of business. Contact fields are left out until they are
 * configured, and no rating, review, award, street address or opening hours
 * appear, because none has been verified.
 */
export function organizationJsonLd() {
  const telephone = contactConfig.isPhoneConfigured
    ? contactConfig.phone
    : contactConfig.isWhatsAppConfigured
      ? `+${contactConfig.whatsappNumber}`
      : undefined;

  return {
    ...context,
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORGANIZATION_ID,
    name: siteConfig.name,
    alternateName: ['Nexverr', 'Nexverr Technologies'],
    url: `${siteConfig.url}/`,
    logo: { '@type': 'ImageObject', url: `${siteConfig.url}/brand/nexverr-symbol.png`, width: 512, height: 512 },
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.region,
      addressCountry: 'IN',
    },
    areaServed: AREA_SERVED,
    founder: { '@type': 'Person', '@id': FOUNDER_ID, name: founder.name },
    knowsAbout: [
      'Website development',
      'Custom software development',
      'ERP systems',
      'Billing and inventory software',
      'Mobile app development',
      'Business process automation',
      'E-commerce development',
      'Restaurant POS software',
      'Textile and garment software',
      'UI/UX design',
    ],
    ...(telephone ? { telephone } : {}),
    ...(contactConfig.isEmailConfigured ? { email: contactConfig.email } : {}),
    ...(siteConfig.socialProfiles.length > 0
      ? { sameAs: siteConfig.socialProfiles.map((profile) => profile.url) }
      : {}),
  };
}

export function webSiteJsonLd() {
  return {
    ...context,
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${siteConfig.url}/`,
    name: siteConfig.name,
    alternateName: 'Nexverr',
    description: siteConfig.description,
    inLanguage: 'en-IN',
    publisher: ORG_REF,
  };
}

export type WebPageType = 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';

export function webPageJsonLd(input: {
  type?: WebPageType;
  title: string;
  description: string;
  path: string;
  dateModified?: string;
  image?: string;
}) {
  const url = absoluteUrl(input.path);
  return {
    ...context,
    '@type': input.type ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: input.title,
    description: input.description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': WEBSITE_ID },
    publisher: ORG_REF,
    ...(input.image ? { primaryImageOfPage: `${siteConfig.url}${input.image}` } : {}),
    ...(input.dateModified ? { dateModified: input.dateModified } : {}),
  };
}

export function serviceJsonLd(input: {
  name: string;
  description: string;
  path: string;
  category?: string;
  audience?: string;
  areaServed?: { type: string; name: string };
  /** Towns inside the area, for the district we visit in person. */
  places?: string[];
}) {
  return {
    ...context,
    '@type': 'Service',
    '@id': `${absoluteUrl(input.path)}#service`,
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: ORG_REF,
    areaServed: input.areaServed
      ? [
          { '@type': input.areaServed.type, name: input.areaServed.name },
          ...(input.places ?? []).map((name) => ({ '@type': 'City', name })),
        ]
      : AREA_SERVED,
    ...(input.category ? { serviceType: input.category } : {}),
    ...(input.audience
      ? { audience: { '@type': 'BusinessAudience', audienceType: input.audience } }
      : {}),
  };
}

/** Trail from the site root down to the current page. */
export function breadcrumbJsonLd(trail: Crumb[]) {
  return {
    ...context,
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function articleJsonLd(input: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  image: string;
}) {
  return {
    ...context,
    '@type': 'Article',
    headline: input.headline,
    description: input.description,
    url: absoluteUrl(input.path),
    mainEntityOfPage: { '@id': `${absoluteUrl(input.path)}#webpage` },
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    image: `${siteConfig.url}${input.image}`,
    author: ORG_REF,
    publisher: ORG_REF,
    inLanguage: 'en-IN',
  };
}

/**
 * A project page. The creator is the company only where a direct engagement is
 * confirmed; founder-portfolio work is credited to the founder.
 */
export function projectJsonLd(input: {
  client: string;
  projectType: string;
  description: string;
  path: string;
  industry: string;
  liveUrl: string;
  image: string;
  relationship: 'nexverr' | 'founder';
}) {
  return {
    ...context,
    '@type': 'WebSite',
    '@id': `${absoluteUrl(input.path)}#work`,
    name: input.client,
    alternateName: `${input.client} ${input.projectType.toLowerCase()}`,
    description: input.description,
    url: input.liveUrl,
    about: input.industry,
    image: `${siteConfig.url}${input.image}`,
    creator:
      input.relationship === 'nexverr'
        ? { '@type': 'Organization', '@id': ORGANIZATION_ID, name: siteConfig.name }
        : { '@type': 'Person', '@id': FOUNDER_ID, name: founder.name },
    mainEntityOfPage: { '@id': `${absoluteUrl(input.path)}#webpage` },
  };
}

/** Only ever called with questions and answers visible on the page. */
export function faqJsonLd(entries: { question: string; answer: string }[]) {
  return {
    ...context,
    '@type': 'FAQPage',
    mainEntity: entries.map((entry) => ({
      '@type': 'Question',
      name: entry.question,
      acceptedAnswer: { '@type': 'Answer', text: entry.answer },
    })),
  };
}

export function itemListJsonLd(name: string, items: { name: string; path: string }[]) {
  return {
    ...context,
    '@type': 'ItemList',
    name,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}
