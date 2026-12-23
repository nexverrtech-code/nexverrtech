import type { Faq } from './faq';
import type { IconName } from './icons';

/**
 * The founder, from the public portfolio (riyazs0506.github.io/Portfolio).
 * Only facts stated there. No awards, client counts or claims are repeated.
 */
export const founder = {
  name: 'Mohammed Riyaz',
  role: 'Founder & Lead Developer',
  image: undefined as string | undefined,
  education: 'B.E. Computer Science and Design, Kongu Engineering College',
  skills: ['Python', 'Java', 'Flask', 'MySQL', 'UI/UX design', 'REST APIs'],
  story: [
    'Mohammed Riyaz founded NEXVERR TECHNOLOGIES in Erode as a software studio for local businesses. It builds custom software, business websites, ERP, mobile apps and automation, and stays with a project from the first call to deployment.',
    'Riyaz trained in computer science and design at Kongu Engineering College, and leads development with that same pairing in mind: a system should be sound underneath and clear on the surface.',
  ],
  links: [
    { label: 'Portfolio', url: 'https://riyazs0506.github.io/Portfolio/' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/mohammed-riyaz-s-173a94292/' },
    { label: 'GitHub', url: 'https://github.com/riyazs0506' },
  ],
} as const;

export const philosophy = [
  {
    title: 'Understand first',
    text: 'We ask to see the register, the spreadsheet and the workaround. They describe the business better than a requirements document.',
  },
  {
    title: 'Say no early',
    text: 'If a ready-made product fits, we will tell you. If a feature will not be used, we will question it before it costs you anything.',
  },
  {
    title: 'Leave you in control',
    text: 'Domains, hosting, code and data belong to your business. You should never need our permission to use your own system.',
  },
] as const;

export const vision = {
  title: 'Where we are heading',
  text: 'Our aim is to become the technology partner that businesses in Erode recommend to one another, then to carry the same way of working across Tamil Nadu and the rest of India.',
} as const;

/** Newest first. Add an entry only when it has happened and can be shown. */
export interface Milestone {
  date: string;
  label: string;
  title: string;
  text: string;
  kind: 'Company' | 'Website' | 'Project';
  link?: { label: string; to: string };
}

export const milestones: Milestone[] = [
  {
    date: '2026-12-22',
    label: 'December 2026',
    title: 'A new website and a ten-brand project directory',
    text: 'We redesigned this website, published a case page for each of ten approved brands, and added regional and industry guides.',
    kind: 'Website',
    link: { label: 'Open the directory', to: '/projects' },
  },
  {
    date: '2026-09-16',
    label: 'September 2026',
    title: 'First practical guides published',
    text: 'Four articles on choosing billing software, restaurant POS, ERP timing, and custom versus ready-made software.',
    kind: 'Company',
    link: { label: 'Read the guides', to: '/blog' },
  },
  {
    date: '2026-09-01',
    label: 'September 2026',
    title: 'NEXVERR TECHNOLOGIES begins in Erode',
    text: 'Mohammed Riyaz founded the company as a software studio for local businesses.',
    kind: 'Company',
    link: { label: 'Read our story', to: '/about' },
  },
];

/** Homepage questions. Direct answer first, supporting detail after. */
export const generalFaqs: Faq[] = [
  {
    question: 'What does Nexverr Technologies do?',
    answer:
      'NEXVERR TECHNOLOGIES designs and builds websites, custom software, ERP, billing systems, mobile apps and business automation. It is based in Erode, Tamil Nadu, and works with businesses across India.',
  },
  {
    question: 'How much does a website or software project cost?',
    answer:
      'It depends on the number of pages or workflows, the integrations involved, and how much content or data already exists. We discuss the requirement first, then give you a written scope and price before any work begins.',
  },
  {
    question: 'How long does software development take?',
    answer:
      'A focused website or first software release usually takes weeks to a few months. Larger systems are delivered in phases, so your team can start using the first part while the next is built.',
  },
  {
    question: 'Does Nexverr serve businesses outside Erode?',
    answer:
      'Yes. Our office is in Erode, and we serve the rest of Tamil Nadu and other Indian states remotely. Visits can be arranged when a project needs them.',
  },
  {
    question: 'Who owns the website or software after it is built?',
    answer:
      'You do. Domain, hosting, code and data are set up in the name of your business wherever possible, and ownership is stated in the project agreement.',
  },
  {
    question: 'Do you provide support after launch?',
    answer:
      'Yes. We offer maintenance for updates, fixes, backups and improvements. What is covered and how to reach us are agreed in writing.',
  },
];

/** Goal-led navigation through the service catalogue. */
export interface ServiceGoal {
  id: string;
  label: string;
  title: string;
  text: string;
  icon: IconName;
  services: string[];
}

export const serviceGoals: ServiceGoal[] = [
  {
    id: 'presence',
    label: 'Build an online presence',
    title: 'Be found, understood and contacted',
    text: 'For businesses that customers look up before they call.',
    icon: 'Globe',
    services: ['website-development', 'ecommerce-development', 'ui-ux-design', 'cloud-deployment-hosting', 'maintenance-technical-support'],
  },
  {
    id: 'operations',
    label: 'Modernise operations',
    title: 'Run the day from one system',
    text: 'For teams held together by registers, spreadsheets and phone calls.',
    icon: 'Settings2',
    services: ['erp-systems', 'billing-inventory-systems', 'manufacturing-software', 'custom-software-development', 'business-automation', 'admin-dashboards-analytics', 'api-third-party-integrations'],
  },
  {
    id: 'customers',
    label: 'Improve customer experience',
    title: 'Serve people faster and remember them',
    text: 'For places where the customer is standing, sitting or waiting in front of you.',
    icon: 'Smile',
    services: ['crm', 'restaurant-pos', 'healthcare-clinic-solutions', 'gym-fitness-management', 'school-college-management', 'mobile-app-development'],
  },
  {
    id: 'product',
    label: 'Launch a digital product',
    title: 'Take an idea to its first users',
    text: 'For founders and companies building something others will subscribe to.',
    icon: 'Rocket',
    services: ['saas-product-development', 'mobile-app-development', 'ui-ux-design', 'ai-ml-solutions', 'cloud-deployment-hosting', 'api-third-party-integrations'],
  },
];
