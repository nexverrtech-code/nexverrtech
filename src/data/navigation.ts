export interface NavLink {
  label: string;
  to: string;
}

/** Desktop navigation. The logo is the link home. */
export const primaryNav: NavLink[] = [
  { label: 'Services', to: '/services' },
  { label: 'Industries', to: '/solutions' },
  { label: 'Projects', to: '/projects' },
  { label: 'Technology', to: '/technology' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const mobileNav: NavLink[] = [{ label: 'Home', to: '/' }, ...primaryNav];

export const mobileSecondaryNav: NavLink[] = [
  { label: 'Areas we serve', to: '/locations' },
  { label: 'Insights', to: '/blog' },
  { label: 'Updates', to: '/updates' },
];

export const footerServiceLinks: NavLink[] = [
  { label: 'Website development', to: '/services/website-development' },
  { label: 'Custom software', to: '/services/custom-software-development' },
  { label: 'ERP systems', to: '/services/erp-systems' },
  { label: 'Billing and inventory', to: '/services/billing-inventory-systems' },
  { label: 'Restaurant POS', to: '/services/restaurant-pos' },
  { label: 'Mobile apps', to: '/services/mobile-app-development' },
  { label: 'All services', to: '/services' },
];

export const footerSolutionLinks: NavLink[] = [
  { label: 'Textile and garments', to: '/solutions/textile-garments' },
  { label: 'Manufacturing', to: '/solutions/manufacturing' },
  { label: 'Agriculture', to: '/solutions/agriculture' },
  { label: 'Restaurants', to: '/solutions/restaurants' },
  { label: 'Retail', to: '/solutions/retail' },
  { label: 'Healthcare', to: '/solutions/healthcare' },
  { label: 'All industries', to: '/solutions' },
];

export const footerAreaLinks: NavLink[] = [
  { label: 'Erode', to: '/locations/erode' },
  { label: 'Coimbatore', to: '/locations/coimbatore' },
  { label: 'Tiruppur', to: '/locations/tiruppur' },
  { label: 'Salem', to: '/locations/salem' },
  { label: 'Namakkal', to: '/locations/namakkal' },
  { label: 'Karur', to: '/locations/karur' },
  { label: 'All areas', to: '/locations' },
];

export const footerCompanyLinks: NavLink[] = [
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Technology', to: '/technology' },
  { label: 'Updates', to: '/updates' },
  { label: 'Insights', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export const legalLinks: NavLink[] = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms-and-conditions' },
];
