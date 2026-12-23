/**
 * The public project directory: ten approved brands.
 *
 * Rules for this file, without exception: names, industries and descriptions
 * come from each business's own live website or from the company's records.
 * `relationship` says honestly who the work belongs to: `nexverr` for a direct
 * Nexverr engagement, `founder` for work from the founder's own portfolio where
 * a direct Nexverr contract has not been confirmed. Change it to `nexverr` once
 * it is. No results, figures or testimonials appear unless verified.
 *
 * This file is imported by the homepage, so it holds card-level fields only.
 * Long-form case-study content lives in `projectStories.ts`.
 */
export type ProjectRelationship = 'nexverr' | 'founder';

export interface Project {
  slug: string;
  /** The client's business name, as they write it. */
  client: string;
  title: string;
  location: string;
  industry: string;
  /** What it is, in two or three words. */
  projectType: string;
  relationship: ProjectRelationship;
  /** One or two lines, used on cards. */
  summary: string;
  /** Editorial line for the gallery. */
  headline: string;
  liveUrl: string;
  /** A second approved site for the same client. */
  secondaryUrl?: { label: string; url: string };
  /** The brand's own colours, read from its live site. */
  brand: { ground: string; ink: string; accent: string };
  /** Slugs from `services.ts` that genuinely describe this work. */
  relatedServices: string[];
  /** Slugs from `industries.ts`. */
  relatedIndustries: string[];
  seoTitle: string;
  metaDescription: string;
}

export const relationshipLabel: Record<ProjectRelationship, string> = {
  nexverr: 'Nexverr project',
  founder: 'Founder portfolio',
};

export const projects: Project[] = [
  {
    slug: 'flintora',
    client: 'Flintora',
    title: 'Flintora',
    location: 'Dharmapuri, Tamil Nadu',
    industry: 'Branding and digital marketing',
    projectType: 'Agency website',
    relationship: 'founder',
    summary: 'A near-black, high-contrast website for a branding, web design and digital marketing studio in Dharmapuri.',
    headline: 'A studio site that opens with a spark',
    liveUrl: 'https://flintora.in/',
    brand: { ground: '#040404', ink: '#ECEBE8', accent: '#FF800D' },
    relatedServices: ['website-development', 'ui-ux-design'],
    relatedIndustries: ['professional-services'],
    seoTitle: 'Flintora Agency Website | Projects | NEXVERR',
    metaDescription: 'Inside the Flintora website: a dark, high-contrast agency site for a branding and digital marketing studio in Dharmapuri, Tamil Nadu. Structure, type and build.',
  },
  {
    slug: 'cricbook',
    client: 'CRICBOOK',
    title: 'CRICBOOK',
    location: 'Tamil Nadu, India',
    industry: 'Sports venue booking',
    projectType: 'Booking platform',
    relationship: 'founder',
    summary: 'A platform for booking cricket grounds and turfs, finding an opponent, joining tournaments and splitting the match fee.',
    headline: 'From an empty slot to a match with two teams',
    liveUrl: 'https://cricbook.nexverrtech.com/',
    brand: { ground: '#F8F7F2', ink: '#173F32', accent: '#27865C' },
    relatedServices: ['custom-software-development', 'saas-product-development', 'api-third-party-integrations', 'ui-ux-design', 'mobile-app-development'],
    relatedIndustries: ['fitness'],
    seoTitle: 'CRICBOOK Sports Booking Platform | Projects | NEXVERR',
    metaDescription: 'Inside CRICBOOK: a sports venue booking platform where teams book a slot, find an opponent, split the fee through Razorpay and receive entry passes.',
  },
  {
    slug: 'kongu-nila-matrimony',
    client: 'Kongu Nila Matrimony',
    title: 'Kongu Nila Matrimony',
    location: 'Tamil Nadu, India',
    industry: 'Matrimony',
    projectType: 'Digital platform',
    relationship: 'nexverr',
    summary: 'A calm, bilingual matrimony website that lets families read, judge and then reach out in their own time.',
    headline: 'Restraint, for a decision families make together',
    liveUrl: 'https://kongu-nila-matrimony.vercel.app/',
    brand: { ground: '#17090D', ink: '#FFF7EA', accent: '#E8D39A' },
    relatedServices: ['website-development', 'ui-ux-design', 'custom-software-development'],
    relatedIndustries: ['professional-services'],
    seoTitle: 'Kongu Nila Matrimony Website Project | NEXVERR',
    metaDescription: 'Explore the digital platform project developed by NEXVERR TECHNOLOGIES for Kongu Nila Matrimony in Tamil Nadu, from the brief to the bilingual interface.',
  },
  {
    slug: 'sri-nagaraja-temple',
    client: 'Sri Nagaraja Temple',
    title: 'Sri Nagaraja Temple',
    location: 'Tamil Nadu, India',
    industry: 'Temple and spiritual services',
    projectType: 'Community platform',
    relationship: 'founder',
    summary: 'A bilingual temple platform covering services, horoscope guidance, charities, membership and consultation booking.',
    headline: 'A temple counter that never closes',
    liveUrl: 'https://divine.mohammedriyazs0506.workers.dev/',
    brand: { ground: '#FFFFFF', ink: '#111111', accent: '#C9A227' },
    relatedServices: ['website-development', 'ui-ux-design', 'custom-software-development'],
    relatedIndustries: ['professional-services'],
    seoTitle: 'Sri Nagaraja Temple Platform | Projects | NEXVERR',
    metaDescription: 'Inside the Sri Nagaraja Temple website: a bilingual English and Tamil platform for temple services, horoscope guidance, charities and consultation booking.',
  },
  {
    slug: 'studioz-d',
    client: 'Studioz D',
    title: 'Studioz D',
    location: 'Tamil Nadu, India',
    industry: 'Photography and personalised gifts',
    projectType: 'Studio website',
    relationship: 'founder',
    summary: 'One website for two businesses under one roof: a photography studio and a personalised gift workshop.',
    headline: 'Capture it. Create it. Keep it.',
    liveUrl: 'https://studiozd.in/',
    brand: { ground: '#14110F', ink: '#FDFBF7', accent: '#30A4A9' },
    relatedServices: ['website-development', 'ui-ux-design', 'ecommerce-development'],
    relatedIndustries: ['photography', 'ecommerce'],
    seoTitle: 'Studioz D Photography Website | Projects | NEXVERR',
    metaDescription: 'Inside the Studioz D website: full-screen photography, story pages and a personalised gift catalogue, held together by one editorial design system.',
  },
  {
    slug: 'xavion-fitness-studio',
    client: 'Xavion Fitness Studio',
    title: 'Xavion Fitness Studio',
    location: 'Thindal, Erode',
    industry: 'Fitness',
    projectType: 'Studio website',
    relationship: 'founder',
    summary: 'A website for a premium gym in Thindal, Erode, built around its training programmes, equipment and coaching.',
    headline: 'A training floor you can walk before you visit',
    liveUrl: 'https://xavionfitness.in/',
    brand: { ground: '#171814', ink: '#F7F4EC', accent: '#C7A76A' },
    relatedServices: ['website-development', 'ui-ux-design', 'gym-fitness-management'],
    relatedIndustries: ['fitness'],
    seoTitle: 'Xavion Fitness Studio Website, Erode | Projects | NEXVERR',
    metaDescription: 'Inside the Xavion Fitness Studio website: training programmes, equipment zones and one-tap WhatsApp enquiries for a premium gym in Thindal, Erode.',
  },
  {
    slug: 'zam-zam-pure-water-system',
    client: 'Zam Zam Pure Water System',
    title: 'Zam Zam Pure Water System',
    location: 'Erode, Tamil Nadu',
    industry: 'Water purifier sales and service',
    projectType: 'Catalogue website',
    relationship: 'founder',
    summary: 'A bilingual product catalogue and service site for RO purifier sales, installation and repair in Erode.',
    headline: 'Purifiers worth displaying',
    liveUrl: 'https://zamzamro.in/',
    brand: { ground: '#FAF9F6', ink: '#202657', accent: '#C6AD7C' },
    relatedServices: ['website-development', 'ui-ux-design', 'ecommerce-development'],
    relatedIndustries: ['retail', 'wholesale-distribution'],
    seoTitle: 'Zam Zam Pure Water System Website | Projects | NEXVERR',
    metaDescription: 'Inside the Zam Zam Pure Water System website: a bilingual RO purifier catalogue with product finishes, a filtration explainer and service booking in Erode.',
  },
  {
    slug: 'sri-aadhi-kumaran-batteries',
    client: 'Sri Aadhi Kumaran Batteries',
    title: 'Sri Aadhi Kumaran Batteries',
    location: 'Erode, Tamil Nadu',
    industry: 'Battery and automotive',
    projectType: 'Business website',
    relationship: 'nexverr',
    summary: 'A business website and battery catalogue for an automotive and inverter battery dealer in Erode.',
    headline: 'Built for the moment a vehicle will not start',
    liveUrl: 'https://sriaadhikumaran.in/',
    brand: { ground: '#FFFFFF', ink: '#0F172A', accent: '#DC2626' },
    relatedServices: ['website-development', 'ui-ux-design', 'maintenance-technical-support'],
    relatedIndustries: ['automotive', 'retail'],
    seoTitle: 'Sri Aadhi Kumaran Batteries Website Project | NEXVERR',
    metaDescription: 'Explore the website project developed by NEXVERR TECHNOLOGIES for Sri Aadhi Kumaran Batteries in Erode, Tamil Nadu: brief, design decisions and catalogue.',
  },
  {
    slug: 'thirupathi-painting-contractors',
    client: 'Thirupathi Painting Contractors',
    title: 'Thirupathi Painting Contractors',
    location: 'Periyar Nagar, Erode',
    industry: 'Painting and finishing',
    projectType: 'Business website',
    relationship: 'founder',
    summary: 'A bilingual website for a painting, putty and polish contractor serving homes and commercial spaces in Erode.',
    headline: 'Give your walls a beautiful new beginning',
    liveUrl: 'https://thirupathi-painting.nexverrtech.com/',
    brand: { ground: '#142A25', ink: '#F5F0E7', accent: '#D5B779' },
    relatedServices: ['website-development', 'ui-ux-design', 'maintenance-technical-support'],
    relatedIndustries: ['real-estate'],
    seoTitle: 'Thirupathi Painting Contractors Website | NEXVERR',
    metaDescription: 'Inside the Thirupathi Painting Contractors website: four focused services, a before-and-after slider and WhatsApp enquiries, in English and Tamil, for Erode.',
  },
  {
    slug: 'dr-marudhamani-dental-clinic',
    client: 'Dr. C. Marudhamani Dental Clinic',
    title: 'Dr. C. Marudhamani Dental Clinic',
    location: 'Erode, Tamil Nadu',
    industry: 'Dental care',
    projectType: 'Clinic website',
    relationship: 'founder',
    summary: 'A dental clinic website that explains treatment through an anatomical tooth, paired with the surgeon’s own professional profile site.',
    headline: 'A clinic that explains before it treats',
    liveUrl: 'https://drmarudhamani.in/',
    secondaryUrl: { label: 'Surgeon profile site', url: 'https://portfolio.drmarudhamani.in/' },
    brand: { ground: '#F7F5F0', ink: '#183448', accent: '#4F7C76' },
    relatedServices: ['website-development', 'ui-ux-design', 'healthcare-clinic-solutions'],
    relatedIndustries: ['healthcare'],
    seoTitle: 'Dr. Marudhamani Dental Clinic Website, Erode | NEXVERR',
    metaDescription: 'Inside the Dr. C. Marudhamani Dental Clinic website in Erode: an anatomical tooth that explains treatment, clear service pages and appointment requests.',
  },
];

export const projectMap = Object.fromEntries(
  projects.map((project) => [project.slug, project]),
) as Record<string, Project>;

export function getProjectBySlug(slug: string): Project | undefined {
  return projectMap[slug];
}

/** Projects that name this service as related. Powers "Related work" blocks. */
export function getProjectsForService(serviceSlug: string): Project[] {
  return projects.filter((project) => project.relatedServices.includes(serviceSlug));
}

export function getProjectsForIndustry(industrySlug: string): Project[] {
  return projects.filter((project) => project.relatedIndustries.includes(industrySlug));
}
