import { services } from '@/data/services';
import { getServiceContent } from '@/data/serviceContent';
import { industries } from '@/data/industries';
import { projects } from '@/data/projects';
import { locations } from '@/data/locations';
import { sortedBlogPosts } from '@/data/blog';
import {
  aboutSeo,
  blogPostSeo,
  blogSeo,
  contactSeo,
  homeSeo,
  locationSeo,
  locationsSeo,
  privacySeo,
  projectSeo,
  projectsSeo,
  serviceSeo,
  servicesSeo,
  solutionSeo,
  solutionsSeo,
  technologySeo,
  termsSeo,
  updatesSeo,
  type RouteSeo,
} from './routeSeo';

/** The list each index page shows, and publishes as an ItemList. */
export const listItems = {
  services: () => services.map((item) => ({ name: item.title, path: `/services/${item.slug}` })),
  industries: () => industries.map((item) => ({ name: item.name, path: `/solutions/${item.slug}` })),
  projects: () => projects.map((item) => ({ name: item.client, path: `/projects/${item.slug}` })),
  locations: () => locations.map((item) => ({ name: item.name, path: `/locations/${item.slug}` })),
  posts: () => sortedBlogPosts.map((item) => ({ name: item.title, path: `/blog/${item.slug}` })),
};

/**
 * Every page that is rendered to HTML and listed in the sitemap. Used by the
 * build only: it touches every content collection, so no page imports it.
 */
export function indexableRoutes(): RouteSeo[] {
  return [
    homeSeo(),
    servicesSeo(listItems.services()),
    ...services.map((service) => serviceSeo(service, getServiceContent(service.slug))),
    solutionsSeo(listItems.industries()),
    ...industries.map(solutionSeo),
    projectsSeo(listItems.projects()),
    ...projects.map(projectSeo),
    technologySeo(),
    locationsSeo(listItems.locations()),
    ...locations.map(locationSeo),
    updatesSeo(),
    blogSeo(listItems.posts()),
    ...sortedBlogPosts.map(blogPostSeo),
    aboutSeo(),
    contactSeo(),
    privacySeo(),
    termsSeo(),
  ];
}
