/**
 * Software architecture illustrations.
 *
 * Each blueprint is four layers, top to bottom. They show how such a system is
 * typically put together. They are reference patterns, not diagrams of a
 * particular client's installation.
 */
export interface BlueprintLayer {
  id: string;
  name: string;
  nodes: string[];
  text: string;
}

export interface Blueprint {
  id: string;
  name: string;
  summary: string;
  layers: BlueprintLayer[];
}

export const architecture: Blueprint = {
  id: 'architecture',
  name: 'How our systems fit together',
  summary: 'Five layers, each replaceable without rebuilding the others.',
  layers: [
    {
      id: 'frontend',
      name: 'Frontend',
      nodes: ['Website', 'Web application', 'Mobile app'],
      text: 'What people touch. We build in React and TypeScript, with pages that load quickly, work with a keyboard and hold their shape on a small phone.',
    },
    {
      id: 'backend',
      name: 'Backend',
      nodes: ['API', 'Business rules', 'Access control'],
      text: 'Where your rules live: prices, approvals, permissions and calculations. Keeping them here means the website, the app and the office screen always agree.',
    },
    {
      id: 'integration',
      name: 'Integrations',
      nodes: ['Payments', 'Messaging', 'Accounting'],
      text: 'Connections to services you already use. Each one is logged and retried, so a slow gateway does not become a missing order.',
    },
    {
      id: 'database',
      name: 'Database',
      nodes: ['Records', 'Files', 'History'],
      text: 'The memory of the business. We design for clean relationships, sensible limits on access, and a record of who changed what.',
    },
    {
      id: 'cloud',
      name: 'Cloud',
      nodes: ['Hosting', 'Backups', 'Monitoring'],
      text: 'The ground everything stands on. Separate testing and live environments, tested backups, and alerts that reach us before they reach you.',
    },
  ],
};

export const blueprints: Blueprint[] = [
  {
    id: 'commerce',
    name: 'Online store with a shop counter',
    summary: 'One stock record serves the website and the billing desk.',
    layers: [
      { id: 'c1', name: 'Customers and staff', nodes: ['Online store', 'Counter billing', 'Order desk'], text: 'Shoppers, cashiers and packers each use a screen made for their task.' },
      { id: 'c2', name: 'Shared rules', nodes: ['Pricing and tax', 'Stock allocation', 'Order status'], text: 'A sale at the counter and a sale online pass through the same price and stock rules.' },
      { id: 'c3', name: 'Connected services', nodes: ['Payment gateway', 'Courier', 'Customer messages'], text: 'Payment confirmation triggers packing, and dispatch triggers a message to the customer.' },
      { id: 'c4', name: 'Records', nodes: ['Products', 'Orders', 'Customers'], text: 'One catalogue and one order history, whichever channel the sale came from.' },
    ],
  },
  {
    id: 'restaurant',
    name: 'Restaurant floor to kitchen',
    summary: 'An order is entered once and followed until the bill is paid.',
    layers: [
      { id: 'r1', name: 'Front of house', nodes: ['Table orders', 'Takeaway counter', 'Kitchen screen'], text: 'Waiters, counter staff and cooks see the same order at different moments.' },
      { id: 'r2', name: 'Service logic', nodes: ['Order routing', 'Menu and modifiers', 'Billing'], text: 'Items go to the right kitchen section, and split or merged bills keep their history.' },
      { id: 'r3', name: 'On-site sync', nodes: ['Local store', 'Print queue', 'Cloud sync'], text: 'Billing can continue during an internet outage and update the cloud afterwards.' },
      { id: 'r4', name: 'Records', nodes: ['Sales', 'Items', 'Day close'], text: 'Every channel closes into one day, ready for the owner by the end of service.' },
    ],
  },
  {
    id: 'manufacturing',
    name: 'Production order to dispatch',
    summary: 'Material and progress are recorded where the work happens.',
    layers: [
      { id: 'm1', name: 'Shop floor and office', nodes: ['Supervisor phone', 'Stores desk', 'Planning screen'], text: 'Short entries at natural pauses: material issued, stage finished, quality checked.' },
      { id: 'm2', name: 'Production logic', nodes: ['Job orders', 'Bill of materials', 'Costing'], text: 'Each entry moves the job forward and adds to its cost at the same time.' },
      { id: 'm3', name: 'Connected services', nodes: ['Accounting', 'Barcode and scales', 'Alerts'], text: 'Weights and codes are read directly, and approved purchases reach accounts.' },
      { id: 'm4', name: 'Records', nodes: ['Stock', 'Work in progress', 'Quality'], text: 'A dependable answer to where a job is, what it used and why anything was rejected.' },
    ],
  },
];
