import type { Service } from '@/data/services';
import type { Industry } from '@/data/industries';
import type { Project } from '@/data/projects';
import type { BlogPost } from '@/data/blog';
import type { Location } from '@/data/locations';
import type { ServiceContent } from '@/data/serviceContent';
import type { Faq } from '@/data/faq';
import { generalFaqs } from '@/data/company';
import { solutionGroupMap } from '@/data/solutions';
import { siteConfig } from './config';
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  founderJsonLd,
  itemListJsonLd,
  organizationJsonLd,
  projectJsonLd,
  serviceJsonLd,
  webPageJsonLd,
  webSiteJsonLd,
  type Crumb,
  type SeoInput,
  type WebPageType,
} from './seo';

/**
 * Metadata for every crawlable route.
 *
 * One builder per page type. The page component, the static renderer, the
 * sitemap, the social-card generator and the breadcrumbs all call the same
 * builder, so they cannot disagree. Content is passed in rather than imported,
 * which keeps this module light for the pages that load it.
 *
 * To add a page: add a builder or an entry here, list it in `siteRoutes.ts`,
 * add the component to `src/routes/pages.ts`, then run `npm run og`.
 */
export interface RouteSeo extends SeoInput {
  priority: number;
  lastmod: string;
  breadcrumbs: Crumb[];
  /** Text for the social card drawn by `npm run og`. */
  card: { label: string; title: string; project?: string };
}

/** Bump when page copy changes materially. A build timestamp would be noise. */
export const CONTENT_UPDATED = '2026-12-22';

/** `/services/erp-systems` becomes `/og/services-erp-systems.jpg`. */
export const ogImage = (path: string) => `/og/${path.slice(1).replace(/\//g, '-') || 'home'}.jpg`;

interface PageInput {
  title: string;
  description: string;
  path: string;
  trail?: Crumb[];
  card: RouteSeo['card'];
  priority: number;
  pageType?: WebPageType;
  lastmod?: string;
  schema?: object[];
  faqs?: Faq[];
}

function page({ trail = [], pageType, lastmod = CONTENT_UPDATED, schema = [], faqs = [], ...rest }: PageInput): RouteSeo {
  const breadcrumbs = trail.length > 0 ? [{ name: 'Home', path: '/' }, ...trail] : [];
  const image = ogImage(rest.path);
  return {
    ...rest,
    image,
    lastmod,
    breadcrumbs,
    schema: [
      webPageJsonLd({ type: pageType, title: rest.title, description: rest.description, path: rest.path, dateModified: lastmod, image }),
      ...(breadcrumbs.length > 0 ? [breadcrumbJsonLd(breadcrumbs)] : []),
      ...schema,
      ...(faqs.length > 0 ? [faqJsonLd(faqs)] : []),
    ],
  };
}

type ListItem = { name: string; path: string };

/* ------------------------------------------------------------- index pages */

export const homeSeo = () =>
  page({
    title: 'Software Company in Erode, Tamil Nadu | NEXVERR TECHNOLOGIES',
    description: siteConfig.description,
    path: '/',
    priority: 1,
    card: { label: siteConfig.tagline, title: 'Your Vision. Our Technology. Extraordinary Possibilities.' },
    schema: [organizationJsonLd(), webSiteJsonLd()],
    faqs: generalFaqs,
  });

export const servicesSeo = (items: ListItem[]) =>
  page({
    title: 'Software & Web Development Services | NEXVERR, Erode',
    description:
      'Twenty services from NEXVERR in Erode: websites, e-commerce, custom software, ERP, CRM, billing, POS, mobile apps, automation, AI, cloud, UI/UX and support.',
    path: '/services',
    priority: 0.9,
    pageType: 'CollectionPage',
    trail: [{ name: 'Services', path: '/services' }],
    card: { label: 'Services', title: 'Twenty ways to make the work easier' },
    schema: [itemListJsonLd('Services', items)],
  });

export const solutionsSeo = (items: ListItem[]) =>
  page({
    title: 'Industry Software Solutions in Tamil Nadu | NEXVERR',
    description:
      'Software and websites by industry: textiles, manufacturing, agriculture, restaurants, retail, healthcare, education, construction, automotive, logistics and more.',
    path: '/solutions',
    priority: 0.9,
    pageType: 'CollectionPage',
    trail: [{ name: 'Industries', path: '/solutions' }],
    card: { label: 'Industries', title: 'Software shaped by the trade it serves' },
    schema: [itemListJsonLd('Industries', items)],
  });

export const projectsSeo = (items: ListItem[]) =>
  page({
    title: 'Website & Software Projects | NEXVERR TECHNOLOGIES',
    description:
      'Ten live websites and platforms you can open today: CRICBOOK, Kongu Nila Matrimony, Studioz D, Zam Zam, Dr Marudhamani Dental Clinic, Flintora and more.',
    path: '/projects',
    priority: 0.9,
    pageType: 'CollectionPage',
    trail: [{ name: 'Projects', path: '/projects' }],
    card: { label: 'Projects', title: 'Ten brands, ten different characters' },
    schema: [itemListJsonLd('Projects', items)],
  });

export const locationsSeo = (items: ListItem[]) =>
  page({
    title: 'Areas We Serve: Erode, Tamil Nadu and India | NEXVERR',
    description:
      'NEXVERR works from one office in Erode. See how we serve Erode district, Coimbatore, Tiruppur, Salem, Namakkal, Karur, the rest of Tamil Nadu and India.',
    path: '/locations',
    priority: 0.7,
    pageType: 'CollectionPage',
    trail: [{ name: 'Areas we serve', path: '/locations' }],
    card: { label: 'Areas we serve', title: 'One office in Erode. Clients wherever they are.' },
    schema: [itemListJsonLd('Areas served', items)],
  });

export const blogSeo = (items: ListItem[]) =>
  page({
    title: 'Insights: Practical Guides to Business Software | NEXVERR',
    description:
      'Straight answers to the questions businesses ask before buying software: cost, choosing a company, billing, POS, ERP, and custom or ready-made.',
    path: '/blog',
    priority: 0.6,
    pageType: 'CollectionPage',
    trail: [{ name: 'Insights', path: '/blog' }],
    card: { label: 'Insights', title: 'Straight answers before you buy software' },
    schema: [itemListJsonLd('Articles', items)],
  });

/* ------------------------------------------------------------- fixed pages */

export const technologySeo = () =>
  page({
    title: 'Technology & Software Architecture | NEXVERR',
    description:
      'How our systems are built: frontend, backend, integrations, database and cloud, with three interactive blueprints for commerce, restaurants and manufacturing.',
    path: '/technology',
    priority: 0.7,
    trail: [{ name: 'Technology', path: '/technology' }],
    card: { label: 'Technology', title: 'What holds good software up' },
  });

export const updatesSeo = () =>
  page({
    title: 'Updates & Milestones | NEXVERR TECHNOLOGIES',
    description:
      'Dated milestones from NEXVERR TECHNOLOGIES in Erode: company news, website releases and new project case pages. Only things that have happened are listed.',
    path: '/updates',
    priority: 0.5,
    trail: [{ name: 'Updates', path: '/updates' }],
    card: { label: 'Updates', title: 'What has happened so far' },
  });

export const aboutSeo = () =>
  page({
    title: 'About NEXVERR TECHNOLOGIES | Software Company in Erode',
    description:
      'NEXVERR TECHNOLOGIES was founded by Mohammed Riyaz in Erode, Tamil Nadu. Meet the founding team, and read how we work and where we are heading.',
    path: '/about',
    priority: 0.8,
    pageType: 'AboutPage',
    trail: [{ name: 'About', path: '/about' }],
    card: { label: 'About', title: 'Started in Erode, for the businesses around us' },
    schema: [organizationJsonLd(), founderJsonLd()],
  });

export const contactSeo = () =>
  page({
    title: 'Contact NEXVERR | Website & Software Enquiries, Erode',
    description:
      'Tell NEXVERR TECHNOLOGIES in Erode, Tamil Nadu what you want to build. Describe the problem in a few sentences and we will reply with questions and an approach.',
    path: '/contact',
    priority: 0.9,
    pageType: 'ContactPage',
    trail: [{ name: 'Contact', path: '/contact' }],
    card: { label: 'Contact', title: 'Tell us what should be easier' },
    schema: [organizationJsonLd()],
  });

export const privacySeo = () =>
  page({
    title: 'Privacy Policy | NEXVERR TECHNOLOGIES',
    description:
      'How NEXVERR TECHNOLOGIES handles information on this website: the enquiry form, analytics, cookies, third-party services and the choices you have.',
    path: '/privacy-policy',
    priority: 0.2,
    trail: [{ name: 'Privacy Policy', path: '/privacy-policy' }],
    card: { label: 'Legal', title: 'Privacy Policy' },
  });

export const termsSeo = () =>
  page({
    title: 'Terms & Conditions | NEXVERR TECHNOLOGIES',
    description:
      'The terms for using the NEXVERR TECHNOLOGIES website: what the content is, client marks, intellectual property, acceptable use and governing law.',
    path: '/terms-and-conditions',
    priority: 0.2,
    trail: [{ name: 'Terms & Conditions', path: '/terms-and-conditions' }],
    card: { label: 'Legal', title: 'Terms & Conditions' },
  });

/** Written to `dist/404.html` and used by the in-app not-found page. */
export const notFoundSeo: SeoInput = {
  title: 'Page Not Found | NEXVERR TECHNOLOGIES',
  description: 'The page you were looking for does not exist, or it has moved.',
  path: '/404',
  noIndex: true,
};

/* ------------------------------------------------------------ detail pages */

export function serviceSeo(service: Service, content: ServiceContent): RouteSeo {
  const path = `/services/${service.slug}`;
  return page({
    title: service.seoTitle,
    description: service.metaDescription,
    path,
    priority: 0.8,
    trail: [{ name: 'Services', path: '/services' }, { name: service.title, path }],
    card: { label: 'Service', title: service.title },
    schema: [
      serviceJsonLd({ name: service.title, description: service.description, path, category: solutionGroupMap[service.group].title }),
    ],
    faqs: [...(content.answer ? [content.answer] : []), ...(content.faqs ?? [])],
  });
}

export function solutionSeo(industry: Industry): RouteSeo {
  const path = `/solutions/${industry.slug}`;
  return page({
    title: industry.seoTitle,
    description: industry.metaDescription,
    path,
    priority: 0.8,
    trail: [{ name: 'Industries', path: '/solutions' }, { name: industry.name, path }],
    card: { label: industry.name, title: industry.headline },
    schema: [
      serviceJsonLd({
        name: `${industry.name} software`,
        description: industry.metaDescription,
        path,
        category: `${industry.name} software`,
        audience: industry.name,
      }),
    ],
    faqs: [industry.answer, ...industry.faqs],
  });
}

export function locationSeo(location: Location): RouteSeo {
  const path = `/locations/${location.slug}`;
  return page({
    title: location.seoTitle,
    description: location.metaDescription,
    path,
    priority: location.slug === 'erode' ? 0.9 : 0.7,
    trail: [{ name: 'Areas we serve', path: '/locations' }, { name: location.name, path }],
    card: { label: location.region, title: location.headline },
    schema: [
      serviceJsonLd({
        name: location.headline,
        description: location.metaDescription,
        path,
        category: 'Software and website development',
        areaServed: { type: location.schemaType, name: location.region },
        places: location.presence === 'office' ? location.places?.map((place) => place.name) : undefined,
      }),
    ],
    faqs: location.faqs,
  });
}

export function projectSeo(project: Project): RouteSeo {
  const path = `/projects/${project.slug}`;
  return page({
    title: project.seoTitle,
    description: project.metaDescription,
    path,
    priority: 0.7,
    trail: [{ name: 'Projects', path: '/projects' }, { name: project.client, path }],
    card: { label: 'Project', title: project.client, project: project.slug },
    schema: [
      projectJsonLd({
        client: project.client,
        projectType: project.projectType,
        description: project.summary,
        path,
        industry: project.industry,
        liveUrl: project.liveUrl,
        image: `/projects/${project.slug}/desktop-1280.webp`,
        relationship: project.relationship,
      }),
    ],
  });
}

export function blogPostSeo(post: BlogPost): RouteSeo {
  const path = `/blog/${post.slug}`;
  const modified = post.updatedAt ?? post.publishedAt;
  return {
    ...page({
      title: post.seoTitle,
      description: post.metaDescription,
      path,
      priority: 0.6,
      lastmod: modified,
      trail: [{ name: 'Insights', path: '/blog' }, { name: post.title, path }],
      card: { label: post.category, title: post.title },
      schema: [
        articleJsonLd({
          headline: post.title,
          description: post.excerpt,
          path,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          image: ogImage(path),
        }),
      ],
      faqs: post.faqs,
    }),
    type: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: modified,
  };
}
