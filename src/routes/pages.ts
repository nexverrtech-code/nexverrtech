import { lazy, type ComponentType } from 'react';
import { matchPath } from 'react-router-dom';

type PageModule = { default: ComponentType };
type Loader = () => Promise<PageModule>;

/**
 * Every route on the site, with the module that renders it. The router, the
 * hydration entry, link prefetching and the static renderer all read this list.
 */
const define = (path: string, source: string, load: Loader) => ({
  path,
  /** Module id in Vite's manifest; the renderer preloads its chunk. */
  source: `src/pages/${source}.tsx`,
  load,
  Component: lazy(load),
});

export const pages = [
  define('/', 'Home', () => import('@/pages/Home')),
  define('/services', 'Services', () => import('@/pages/Services')),
  define('/services/:slug', 'ServiceDetail', () => import('@/pages/ServiceDetail')),
  define('/solutions', 'Solutions', () => import('@/pages/Solutions')),
  define('/solutions/:slug', 'SolutionDetail', () => import('@/pages/SolutionDetail')),
  define('/projects', 'Projects', () => import('@/pages/Projects')),
  define('/projects/:slug', 'ProjectDetail', () => import('@/pages/ProjectDetail')),
  define('/technology', 'Technology', () => import('@/pages/Technology')),
  define('/locations', 'Locations', () => import('@/pages/Locations')),
  define('/locations/:slug', 'LocationDetail', () => import('@/pages/LocationDetail')),
  define('/updates', 'Updates', () => import('@/pages/Updates')),
  define('/blog', 'Blog', () => import('@/pages/Blog')),
  define('/blog/:slug', 'BlogPost', () => import('@/pages/BlogPost')),
  define('/about', 'About', () => import('@/pages/About')),
  define('/contact', 'Contact', () => import('@/pages/Contact')),
  define('/privacy-policy', 'PrivacyPolicy', () => import('@/pages/PrivacyPolicy')),
  define('/terms-and-conditions', 'TermsAndConditions', () => import('@/pages/TermsAndConditions')),
  define('*', 'NotFound', () => import('@/pages/NotFound')),
];

export function matchPage(pathname: string) {
  return pages.find((page) => matchPath({ path: page.path, end: true }, pathname));
}

/** Fetches the code for a path. Never rejects: navigation handles failures. */
export async function preloadRoute(path: string): Promise<void> {
  try {
    await matchPage(path.split(/[?#]/)[0])?.load();
  } catch {
    /* The router will retry and show its own error state. */
  }
}
