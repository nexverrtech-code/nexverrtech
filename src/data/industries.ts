import type { IconName } from './icons';
import type { Faq } from './faq';

export interface IndustryChallenge {
  title: string;
  description: string;
}

export interface Industry {
  slug: string;
  name: string;
  icon: IconName;
  /** What this kind of business typically needs software for. One line, used on cards. */
  focus: string;

  /** Page H1. */
  headline: string;
  /** Lead paragraph under the H1. */
  intro: string;
  /** The first question a buyer asks, answered in under 60 words. Shown and marked up. */
  answer: Faq;
  /** What usually goes wrong in this industry before a system exists. */
  challenges: IndustryChallenge[];
  /** How the work is approached. Two or three paragraphs. */
  approach: string[];
  /** Capability list — what a system for this industry usually has to do. */
  capabilities: string[];
  /** Service slugs from `services.ts` that genuinely apply here. */
  services: string[];
  faqs: Faq[];

  seoTitle: string;
  metaDescription: string;
  ogImage?: string;
}

/**
 * Industries NEXVERR builds for, and the landing page content for each.
 *
 * These describe capability and how the work is approached — not client
 * history. A case study appears on an industry page only when a real project in
 * `projects.ts` is tagged to it.
 */
export const industries: Industry[] = [
  {
    slug: 'retail',
    name: 'Retail & Supermarkets',
    icon: 'Store',
    focus: 'Billing, stock and counter operations.',
    headline: 'Retail software that keeps the counter moving',
    intro:
      'Retail runs on two things being right at the same time: the bill in front of the customer and the stock behind the shop. Software for a shop or showroom has to serve both without adding a single step to the sale.',
    answer: {
      question: 'What software does a retail shop need?',
      answer:
        'A retail shop needs billing and stock in one system, so every sale reduces the stock figure as it happens. Barcode lookup, purchase and return records, low-stock lists and GST reports cover most of the day. Accounting can be connected later.',
    },
    challenges: [
      {
        title: 'Stock on paper, stock on the shelf',
        description:
          'Counts drift the moment sales, returns and damages are recorded in different places — or not recorded at all. Nobody notices until an order cannot be fulfilled.',
      },
      {
        title: 'Billing that slows the queue',
        description:
          'Searching for an item, applying the right price and adding tax by hand costs seconds per line, and those seconds are paid for in front of a waiting customer.',
      },
      {
        title: 'Reordering by memory',
        description:
          'Without a live view of what is moving, purchase decisions are made from instinct: fast sellers run out while slow stock sits and ties up money.',
      },
      {
        title: 'No usable picture of the month',
        description:
          'Sales, tax and margin data exist as a pile of bills. Pulling a straight answer out of it is a weekend job, so it never quite happens.',
      },
    ],
    approach: [
      'We start at the counter, because that is where the system either works or gets abandoned. The billing screen is built around the items you actually sell and the way your staff already work — keyboard-first where speed matters, with tax, discounts and units configured to your rules rather than a generic template.',
      'Behind it, every sale, purchase and adjustment moves the same stock record, so the shelf and the screen agree. Reports come off that same data, which means the month-end view is a page you open, not a file somebody has to build.',
    ],
    capabilities: [
      'Fast billing and invoice generation at the counter',
      'Live stock levels with stock-in, stock-out and adjustments',
      'Supplier, purchase and return records',
      'Low-stock visibility and reorder support',
      'Barcode and item-code driven item lookup',
      'Daily, monthly, tax and item-wise sales reporting',
    ],
    services: [
      'billing-inventory-systems',
      'erp-systems',
      'custom-software-development',
      'admin-dashboards-analytics',
      'website-development',
    ],
    faqs: [
      {
        question: 'Can a retail system be built for the way our shop already prices things?',
        answer:
          'Yes — that is the point of building rather than buying. Units, slabs, customer-specific rates, tax treatment and discount rules are configured to match what you do today, so nobody has to change their habits to satisfy the software.',
      },
      {
        question: 'Do we need new hardware at the counter?',
        answer:
          'Usually not. Systems are built to run in a browser on the machine you already use, and to work with the printer and barcode scanner you already own wherever those are supported.',
      },
      {
        question: 'What happens to the stock data we already have?',
        answer:
          'Existing item, price and stock lists are imported during setup when they are available as a spreadsheet or an export from your current tool, so you do not start from an empty system.',
      },
    ],
    seoTitle: 'Software for Retail Shops & Supermarkets | NEXVERR',
    metaDescription:
      'Retail software for shops and showrooms — fast billing at the counter, live stock levels, supplier and purchase records, and reports that show what actually sells.',
  },
  {
    slug: 'ecommerce',
    name: 'E-Commerce',
    icon: 'ShoppingCart',
    focus: 'Catalog, checkout and order fulfilment.',
    headline: 'E-commerce built around your catalog, not a template',
    intro:
      'An online store is only as good as the rules underneath it — how you price, tax, pack and ship. We build the storefront around those rules instead of bending the business to fit a theme.',
    answer: {
      question: 'What does an online store need besides a website?',
      answer:
        'An online store needs a product catalogue, a mobile checkout, a payment gateway, and a way to pack, dispatch and return orders. The part most stores miss is stock: the website and the counter should read the same figure.',
    },
    challenges: [
      {
        title: 'A catalog that does not fit the platform',
        description:
          'Variants, bundles, minimum quantities and slab pricing are where generic stores stop being generic, and where most of the manual workarounds begin.',
      },
      {
        title: 'Checkout drop-off',
        description:
          'Every extra field, redirect and surprise charge costs orders. Checkout has to be short, honest about the total, and reliable on a mid-range phone.',
      },
      {
        title: 'Orders managed in messages',
        description:
          'When order status lives in chat threads and notebooks, packing, dispatch and returns depend on whoever remembers. Customers feel it first.',
      },
      {
        title: 'Two versions of inventory',
        description:
          'A store that does not share stock with the counter oversells. Keeping both in one place removes an entire class of apology.',
      },
    ],
    approach: [
      'We model the catalog first — products, variants, pricing rules, tax and delivery charges — because everything visible downstream is decided there. The storefront is then built to make finding and buying short: clear listings, honest totals, and a checkout that asks only for what is needed to fulfil the order.',
      'Operations get the same attention as the shopfront. Orders, packing status, dispatch and returns run through one admin view, and payment, shipping and messaging services are integrated so status reaches the customer without anyone typing it out.',
    ],
    capabilities: [
      'Product catalog with variants, pricing and tax rules',
      'Cart and checkout tuned for mobile',
      'Payment gateway integration',
      'Order, packing, dispatch and returns workflow',
      'Customer accounts and order history',
      'Admin dashboard for daily operations',
    ],
    services: [
      'ecommerce-development',
      'website-development',
      'billing-inventory-systems',
      'api-third-party-integrations',
      'ui-ux-design',
    ],
    faqs: [
      {
        question: 'Should we build a store or use a ready-made platform?',
        answer:
          'If your catalog, pricing and fulfilment fit a standard platform, use it — we will say so. Building makes sense when the rules are the business: unusual pricing, B2B accounts, or a store that has to share stock and billing with systems you already run.',
      },
      {
        question: 'Can the store share stock with our shop counter?',
        answer:
          'Yes, when both sides are in scope. Either the store and the counter write to one stock record, or the two systems are integrated so levels stay in step.',
      },
      {
        question: 'Which payment gateways can be integrated?',
        answer:
          'Any gateway that publishes an API and is available to your business. The right choice usually comes down to settlement time, charges and the payment modes your customers actually use.',
      },
    ],
    seoTitle: 'Catalogue, Checkout & Order Systems for Brands | NEXVERR',
    metaDescription:
      'E-commerce solutions covering catalog and pricing rules, mobile checkout and payments, order and delivery workflows, and the admin tools your team runs the store from.',
  },
  {
    slug: 'restaurants',
    name: 'Restaurants & Hospitality',
    icon: 'UtensilsCrossed',
    focus: 'Orders, tables, kitchen flow and billing.',
    headline: 'Restaurant software built for the speed of service',
    intro:
      'A restaurant system is judged during the rush, not during a demo. It has to take an order, get it to the kitchen and close the bill without anyone waiting on the software.',
    answer: {
      question: 'What should restaurant software do?',
      answer:
        'Restaurant software should take the order once and carry it to the kitchen, the bill and the day’s closing report. It needs table and takeaway orders, kitchen tickets, split bills, menu and tax settings, and sales by item and payment mode.',
    },
    challenges: [
      {
        title: 'Orders lost between floor and kitchen',
        description:
          'Handwritten tickets, shouted amendments and three order channels at once are how the wrong dish reaches the wrong table on the busiest night.',
      },
      {
        title: 'Billing that holds up the table',
        description:
          'Split bills, item-level edits, tax and service charges have to be handled in seconds — with the next party already waiting at the door.',
      },
      {
        title: 'Dine-in, takeaway and delivery as separate worlds',
        description:
          'Three channels running on three systems means three versions of the day, and no single number anyone trusts at closing time.',
      },
      {
        title: 'No read on what is actually profitable',
        description:
          'Without item-level sales and consumption, menu decisions are made on impression — which dishes feel popular rather than which ones pay.',
      },
    ],
    approach: [
      'We design the order path first: how an order is taken, how it reaches the kitchen, and how it becomes a bill. That path is built to be fast with one hand on a screen and a queue waiting, because that is the real operating condition.',
      'Menu, pricing, taxes and modifiers are configured to your outlet, and every channel — dine-in, takeaway, delivery — closes into the same day. At the end of service, sales, item performance and payment modes are one report rather than three reconciliations.',
    ],
    capabilities: [
      'Table, takeaway and delivery order handling',
      'Kitchen order tickets and order status',
      'Menu, modifier, pricing and tax configuration',
      'Split, merge and part-payment billing',
      'Daily sales, item-wise and payment-mode reports',
      'Multi-outlet views where more than one branch runs',
    ],
    services: [
      'restaurant-pos',
      'billing-inventory-systems',
      'custom-software-development',
      'mobile-app-development',
      'admin-dashboards-analytics',
    ],
    faqs: [
      {
        question: 'Does the POS work if the internet drops during service?',
        answer:
          'That requirement is agreed up front, because it shapes the architecture. Where service cannot depend on connectivity, the system is designed to keep billing locally and sync when the connection returns.',
      },
      {
        question: 'Can it handle more than one outlet?',
        answer:
          'Yes. Each outlet runs its own service with its own menu and pricing where needed, while owners get a consolidated view across all of them.',
      },
      {
        question: 'Can delivery platform orders come into the same system?',
        answer:
          'Where the platform exposes an integration for your account, those orders can be pulled into the same order flow. Where it does not, the system is designed so entering them by hand takes seconds rather than interrupting service.',
      },
    ],
    seoTitle: 'Software for Restaurants, Cafés & Hotels | NEXVERR',
    metaDescription:
      'Restaurant software built for service speed — dine-in, takeaway and delivery orders, kitchen tickets, menu and tax setup, fast billing and daily sales reports.',
  },
  {
    slug: 'manufacturing',
    name: 'Manufacturing',
    icon: 'Factory',
    focus: 'Production, materials and job tracking.',
    headline: 'Manufacturing software that makes the floor visible',
    intro:
      'Most production problems are visibility problems. When job status, material consumption and output are only assembled at month end, decisions are always made a month late.',
    answer: {
      question: 'What does manufacturing software track?',
      answer:
        'Manufacturing software tracks each job from raw material to dispatch. It records material issued, work in progress, output by machine or operator, rejections with reasons, and the real cost of the order, so a delivery date can be answered without walking the floor.',
    },
    challenges: [
      {
        title: 'Job status nobody can answer quickly',
        description:
          'Where a job is, what is holding it up and when it will ship are questions that get answered by walking the floor and asking three people.',
      },
      {
        title: 'Material consumption reconstructed afterwards',
        description:
          'Issued quantities recorded in registers and estimated later make costing an approximation — and approximations compound across a year.',
      },
      {
        title: 'Work-in-progress that only exists in people',
        description:
          'Half-finished work sitting between stages is real value and real risk, and it is usually the least documented thing in the plant.',
      },
      {
        title: 'Quality data that never comes back',
        description:
          'Rejections are recorded as a number, not as a cause, so the same defect is paid for repeatedly.',
      },
    ],
    approach: [
      'We map the actual route a job takes through the floor — stages, handoffs, who records what, and where the paper currently is. The system is then built to capture status at those same points, in the few seconds an operator or supervisor can spare.',
      'Material issue, consumption and returns are recorded against the job rather than the month, so costing follows the work. Output, work-in-progress, rejections and reasons roll up into views that a supervisor and an owner can each read for their own decisions.',
    ],
    capabilities: [
      'Job and production order tracking through each stage',
      'Raw material issue, consumption and return records',
      'Work-in-progress visibility across the floor',
      'Quality checks, rejection logging and reasons',
      'Machine, batch or operator-wise output records',
      'Production, efficiency and costing reports',
    ],
    services: [
      'manufacturing-software',
      'erp-systems',
      'custom-software-development',
      'business-automation',
      'admin-dashboards-analytics',
    ],
    faqs: [
      {
        question: 'Our process is unusual. Will standard ERP modules fit it?',
        answer:
          'Often not, and forcing it is how ERP projects fail. We map your route first and build to it — using standard modules where they genuinely fit and custom work where your process is the thing that makes you competitive.',
      },
      {
        question: 'How does data get entered on the floor?',
        answer:
          'At the points where work already stops: a stage completion, a material issue, a quality check. Entry is designed to be a few taps on a shared screen or phone, because anything longer will not survive a busy shift.',
      },
      {
        question: 'Can it work alongside our accounting software?',
        answer:
          'Yes. Where your accounting tool supports import or an API, production and material data can be handed over instead of being typed twice.',
      },
    ],
    seoTitle: 'Software for Factories & Production Units | NEXVERR',
    metaDescription:
      'Manufacturing solutions that make the floor visible — job orders, material consumption, work-in-progress, quality logging and output reporting as work happens.',
  },
  {
    slug: 'education',
    name: 'Education',
    icon: 'GraduationCap',
    focus: 'Admissions, attendance, academics and fees.',
    headline: 'Software for schools and colleges that runs the academic year',
    intro:
      'An institution runs on a calendar that does not move. Admissions, attendance, examinations and fees all have deadlines, and the administrative load peaks at exactly the same moments every year.',
    answer: {
      question: 'What does school management software include?',
      answer:
        'School management software keeps one record for each student and builds everything else on it: admissions, attendance, timetable, examinations, fees and receipts. Staff, students and parents each see only what concerns them.',
    },
    challenges: [
      {
        title: 'Admissions spread across registers and spreadsheets',
        description:
          'Applications, documents and follow-ups in separate places mean duplicated records and enquiries nobody is clearly responsible for.',
      },
      {
        title: 'Attendance that takes a period to compile',
        description:
          'Collected on paper and consolidated later, attendance is never current when someone actually needs it.',
      },
      {
        title: 'Fees and dues chased manually',
        description:
          'Working out who has paid what, and reminding the rest, is a recurring administrative task that grows with every batch.',
      },
      {
        title: 'Parents and staff asking the office for everything',
        description:
          'Routine questions — marks, attendance, dues, timetable — become phone calls because there is nowhere else to look.',
      },
    ],
    approach: [
      'We build around the academic calendar rather than a generic database: admissions to enrolment, attendance to academics, examinations to results, and fees to receipts and dues. Each role — office staff, faculty, management — gets the view their work needs and nothing they do not.',
      'Routine questions are moved off the office desk by giving students and parents controlled access to their own information. Access is scoped tightly, because in an institution most of what the system holds is about minors.',
    ],
    capabilities: [
      'Admissions, enquiries and student records',
      'Attendance capture and shortfall visibility',
      'Timetable, subject and faculty allocation',
      'Examinations, marks and result processing',
      'Fee structures, collection, receipts and dues',
      'Role-based access for staff, students and parents',
    ],
    services: [
      'school-college-management',
      'custom-software-development',
      'mobile-app-development',
      'website-development',
      'admin-dashboards-analytics',
    ],
    faqs: [
      {
        question: 'Can it handle our own fee structure and exam pattern?',
        answer:
          'Yes. Fee heads, instalments, concessions, grading schemes and result rules are configured to your institution — they are usually the part a ready-made product cannot bend far enough to fit.',
      },
      {
        question: 'Do parents need an app?',
        answer:
          'Only if it earns its place. A mobile-friendly portal covers most institutions; an app is worth building when notifications and daily use justify it.',
      },
      {
        question: 'How is student data protected?',
        answer:
          'Access is role-based, so each person sees only the records their role requires, and changes to sensitive records are traceable. Hosting, backups and retention are agreed with the institution before launch.',
      },
    ],
    seoTitle: 'Software for Schools, Colleges & Institutes | NEXVERR',
    metaDescription:
      'Education solutions for schools and colleges — admissions and student records, attendance, timetables, examinations, fee collection, dues and parent access.',
  },
  {
    slug: 'healthcare',
    name: 'Healthcare',
    icon: 'HeartPulse',
    focus: 'Appointments, patient records and billing.',
    headline: 'Clinic and healthcare software built around patient flow',
    intro:
      'In a clinic the software is standing between a patient and their consultation. It has to be quick at the front desk, quiet in the consultation room, and careful with everything it stores.',
    answer: {
      question: 'What does clinic management software do?',
      answer:
        'Clinic management software keeps appointments, patient history, prescriptions and billing together. A returning patient is found in seconds, the doctor sees earlier visits, and every change to a record shows who made it and when.',
    },
    challenges: [
      {
        title: 'A waiting room that does not match the book',
        description:
          'Appointments taken by phone, by message and in person drift apart from the actual queue, and the front desk absorbs the difference.',
      },
      {
        title: 'History scattered across visits',
        description:
          'When previous consultations, prescriptions and reports are not in one place, the patient is asked to remember them.',
      },
      {
        title: 'Billing separated from the visit',
        description:
          'Consultation, procedures and pharmacy recorded separately means reconciliation at the end of every day, and disputes that are hard to settle.',
      },
      {
        title: 'Sensitive records with open access',
        description:
          'Shared logins make it impossible to say who saw or changed what — exactly the question that matters most if it is ever asked.',
      },
    ],
    approach: [
      'We design around the visit: booking, arrival, consultation, prescription, billing and follow-up. Each screen is built for the person using it at that moment — a front desk that can register and bill quickly, a consultation view that shows history without hunting.',
      'Access is role-based from the start, and record changes are traceable. Hosting, backup and retention decisions are made deliberately with the practice, not left to a default.',
    ],
    capabilities: [
      'Appointment scheduling and queue visibility',
      'Patient registration, records and visit history',
      'Consultation notes, prescriptions and report attachments',
      'Billing for consultation, procedures and pharmacy',
      'Role-based access with traceable record changes',
      'Follow-up and recall reminders',
    ],
    services: [
      'healthcare-clinic-solutions',
      'custom-software-development',
      'billing-inventory-systems',
      'mobile-app-development',
      'cloud-deployment-hosting',
    ],
    faqs: [
      {
        question: 'Can patients book online?',
        answer:
          'Yes, where the practice wants it. Online booking is built to respect the same slot rules the front desk uses, so the queue on screen is the queue in the waiting room.',
      },
      {
        question: 'Will it suit a single-doctor clinic?',
        answer:
          'Scope is matched to the practice. A single-doctor clinic usually needs appointments, records and billing done well rather than a hospital-scale system, and that is what gets built.',
      },
      {
        question: 'Where is patient data stored?',
        answer:
          'Wherever the practice decides — your own cloud account, or hosting arranged as part of the project. Storage location, backups and who can access what are agreed in writing before the system goes live.',
      },
    ],
    seoTitle: 'Software & Websites for Clinics and Doctors | NEXVERR',
    metaDescription:
      'Healthcare solutions built around patient flow — appointments, patient records and visit history, prescriptions, billing, and controlled access to sensitive data.',
  },
  {
    slug: 'fitness',
    name: 'Fitness',
    icon: 'Dumbbell',
    focus: 'Memberships, plans and renewals.',
    headline: 'Gym and studio software that protects renewals',
    intro:
      'A fitness business lives on renewals, and renewals are lost quietly — a membership expires, nobody notices for three weeks, and the member has already stopped coming.',
    answer: {
      question: 'What does gym management software do?',
      answer:
        'Gym management software records members, plans, attendance and payments, and shows whose membership is about to end. That renewal list is usually the most valuable screen, because most lost members simply lapse without anyone noticing.',
    },
    challenges: [
      {
        title: 'Expiries discovered too late',
        description:
          'When membership end dates live in a register, the reminder goes out after the member has already drifted away.',
      },
      {
        title: 'Attendance nobody records',
        description:
          'Without check-in data there is no way to see who has stopped turning up — the earliest and clearest signal of a cancellation.',
      },
      {
        title: 'Plans that have quietly multiplied',
        description:
          'Offers, referral rates and personal-training add-ons accumulate until nobody can say with confidence what a given member is actually paying for.',
      },
      {
        title: 'Dues tracked from memory',
        description:
          'Instalments and part payments recorded informally turn into awkward conversations and money that is never collected.',
      },
    ],
    approach: [
      'We put membership state at the centre: who is active, on what plan, until when, and what they owe. Everything else — check-in, renewals, reminders, dues — is built around keeping that state true without extra work at the desk.',
      'Check-in is designed to take a second, because data that costs more than that will not be collected. From it, the system surfaces the two lists that matter: members expiring soon, and members who have stopped showing up.',
    ],
    capabilities: [
      'Member registration, profiles and documents',
      'Plans, packages, add-ons and pricing',
      'Check-in and attendance records',
      'Renewal, expiry and lapsed-member visibility',
      'Payments, instalments and dues tracking',
      'Trainer and batch allocation where required',
    ],
    services: [
      'gym-fitness-management',
      'custom-software-development',
      'mobile-app-development',
      'website-development',
      'business-automation',
    ],
    faqs: [
      {
        question: 'Can members be reminded automatically before expiry?',
        answer:
          'Yes. Reminder rules are set to your timing — a set number of days before expiry, on the day, and after — and sent through the channel your members actually read, subject to what the messaging provider you choose allows.',
      },
      {
        question: 'Do we need biometric or card check-in?',
        answer:
          'Only if you want it. Check-in can be a search by name or phone number at the desk; biometric or card readers are integrated when the hardware supports it and the volume justifies it.',
      },
      {
        question: 'Can it run more than one branch?',
        answer:
          'Yes — members, plans and attendance can be scoped per branch, with a combined view for the owner.',
      },
    ],
    seoTitle: 'Websites & Software for Gyms and Studios | NEXVERR',
    metaDescription:
      'Fitness solutions for gyms and studios — member profiles, plans and packages, check-in and attendance, renewal and expiry tracking, and dues reporting.',
  },
  {
    slug: 'logistics',
    name: 'Logistics',
    icon: 'Truck',
    focus: 'Dispatch, tracking and delivery records.',
    headline: 'Logistics software for dispatch, delivery and proof',
    intro:
      'Logistics is a chain of small commitments, each of which has to be recorded somewhere. When the record lives in phone calls, every dispute becomes one person’s word against another’s.',
    answer: {
      question: 'What does logistics software track?',
      answer:
        'Logistics software tracks each consignment from booking to proof of delivery. It assigns the vehicle and driver, collects status updates from a phone, stores the signed proof, and compares trip income with fuel and other expenses.',
    },
    challenges: [
      {
        title: 'Status by phone call',
        description:
          'Where a consignment is, and whether it was delivered, is established by ringing a driver — repeatedly, and usually while a customer waits on another line.',
      },
      {
        title: 'Proof of delivery on paper',
        description:
          'Signed slips that travel back with the vehicle get lost, delayed or damaged, and billing waits on them.',
      },
      {
        title: 'Trips planned without a full picture',
        description:
          'Vehicle availability, driver assignment and load are held in different heads, so capacity is wasted and the same vehicle is promised twice.',
      },
      {
        title: 'Costs that only surface later',
        description:
          'Fuel, tolls, maintenance and driver expenses recorded loosely make per-trip profitability an estimate rather than a fact.',
      },
    ],
    approach: [
      'We build the consignment and the trip as first-class records, so every status change has a place to live: booked, assigned, picked up, in transit, delivered. Updates are captured from a phone in a few taps, because that is what a driver can realistically do.',
      'Proof of delivery is captured digitally at the point of handover, which unblocks billing the same day. Trip costs are recorded against the trip, so profitability is a report rather than an argument.',
    ],
    capabilities: [
      'Consignment and trip records with status history',
      'Vehicle and driver assignment',
      'Mobile status updates from the field',
      'Digital proof of delivery capture',
      'Trip cost, fuel and expense records',
      'Delivery performance and cost reporting',
    ],
    services: [
      'custom-software-development',
      'mobile-app-development',
      'business-automation',
      'api-third-party-integrations',
      'admin-dashboards-analytics',
    ],
    faqs: [
      {
        question: 'Do drivers need a smartphone app?',
        answer:
          'Usually a light mobile interface is enough — status updates and proof of delivery. A full app is worth building when offline capture, navigation or scanning become part of the job.',
      },
      {
        question: 'Can customers track their own consignment?',
        answer:
          'Yes, where you want that. A tracking view can be exposed against a consignment number, showing only the status information you choose to share.',
      },
      {
        question: 'Can it work with the systems our clients already use?',
        answer:
          'Where those systems expose an API or accept structured files, bookings and status can be exchanged automatically instead of being re-keyed at both ends.',
      },
    ],
    seoTitle: 'Logistics & Delivery Management Software | NEXVERR',
    metaDescription:
      'Logistics solutions for dispatch and delivery — consignment and trip records, driver and vehicle assignment, live status, digital proof of delivery and costing.',
  },
  {
    slug: 'real-estate',
    name: 'Construction & Real Estate',
    icon: 'Building2',
    focus: 'Site progress, materials, listings and follow-up.',
    headline: 'Construction and real estate software, from site to sale',
    intro:
      'Property is a long sales cycle with a short memory. Most of what is lost is not lost to a competitor — it is lost to a follow-up that never happened.',
    answer: {
      question: 'What software do builders and property firms use?',
      answer:
        'Builders need site-wise records of material, labour and contractor cost with daily progress. Property firms need listings, enquiry follow-up and site-visit tracking. A firm that builds and sells can keep both in one system with shared project data.',
    },
    challenges: [
      {
        title: 'Enquiries scattered across channels',
        description:
          'Calls, portal leads, messages and walk-ins arrive in four places, and only some of them are written down anywhere.',
      },
      {
        title: 'Follow-up that depends on one person',
        description:
          'When the next conversation lives in an agent’s head or phone, it leaves with them — along with the client relationship.',
      },
      {
        title: 'Listings out of date the moment they change',
        description:
          'Availability, price and status updated in one place but not another means showing a client something that is already sold.',
      },
      {
        title: 'Site cost known only at the end',
        description:
          'Cement, steel, labour and contractor bills reach the office days late, so an overrun is noticed after the money has been spent.',
      },
      {
        title: 'No view of the pipeline',
        description:
          'Without stages, there is no way to tell a slow month from a stalled one until the quarter has already gone.',
      },
    ],
    approach: [
      'We keep two records straight: the property and the enquiry. Properties carry their own media, specification, price and availability; enquiries carry their source, the person, the properties shown and the next action with a date on it.',
      'From there the pipeline becomes visible — what stage each enquiry is at, what is overdue, and which sources are actually producing business. Agents get their own list; management gets the whole board.',
    ],
    capabilities: [
      'Site-wise material, labour and contractor cost records',
      'Daily progress updates with photographs',
      'Property listings with media, specification and availability',
      'Enquiry capture with source tracking',
      'Site visits, follow-ups and reminders',
      'Agent assignment and ownership',
      'Pipeline stages and conversion reporting',
      'Public listing website or portal',
    ],
    services: [
      'crm',
      'website-development',
      'custom-software-development',
      'mobile-app-development',
      'admin-dashboards-analytics',
    ],
    faqs: [
      {
        question: 'Can enquiries from our website come straight in?',
        answer:
          'Yes, when the website is part of the scope or exposes its submissions. The enquiry lands as a record with its source attached rather than as another email to sort.',
      },
      {
        question: 'Can agents use it on a phone?',
        answer:
          'They have to — most of this work happens at a site, not a desk. Interfaces for enquiry and visit capture are designed mobile-first.',
      },
      {
        question: 'Is this a CRM or a listing site?',
        answer:
          'It can be either or both. Many businesses start with the public listing site and add the enquiry pipeline once the volume makes manual follow-up expensive.',
      },
    ],
    seoTitle: 'Construction & Real Estate Software | NEXVERR',
    metaDescription:
      'Construction and real estate software: site-wise material and labour cost, progress updates, property listings, site-visit follow-up and sales pipeline reports.',
  },
  {
    slug: 'finance',
    name: 'Finance',
    icon: 'Landmark',
    focus: 'Records, reporting and process automation.',
    headline: 'Software for finance and accounts operations',
    intro:
      'Finance teams lose most of their week to work that is necessary but not skilled: re-entering the same figures, chasing approvals, and assembling the same report from the same four sources.',
    answer: {
      question: 'What can software automate in a finance team?',
      answer:
        'Software can automate entry checks, approvals, reconciliation lists and scheduled reports. Judgement stays with people. The gain is a clear record of who approved what, limits that enforce themselves, and month-end work that starts from clean data.',
    },
    challenges: [
      {
        title: 'The same data entered twice',
        description:
          'Figures copied between a billing tool, a spreadsheet and an accounting package introduce differences that someone then has to find.',
      },
      {
        title: 'Approvals by message',
        description:
          'When a sanction is a chat reply, there is no record of who approved what, when, or against which limit.',
      },
      {
        title: 'Reconciliation as a monthly event',
        description:
          'Left to month end, differences are old, cold and expensive to trace back to the transaction that caused them.',
      },
      {
        title: 'Reports rebuilt by hand',
        description:
          'A recurring report assembled manually every cycle is a recurring cost, and it is wrong the moment a source changes.',
      },
    ],
    approach: [
      'We start with the documents and the movements: what is raised, what is approved, what is received and what is recorded. Then we remove the re-entry between them, either by holding the record in one place or by integrating the systems that already hold it.',
      'Approvals get structure — limits, sequence and an audit trail — and recurring reports are generated on a schedule from live data instead of being rebuilt each cycle. We stay inside operations and reporting; we do not advise on accounting treatment.',
    ],
    capabilities: [
      'Structured records for transactions and documents',
      'Approval workflows with limits and audit trail',
      'Integration with existing accounting tools',
      'Reconciliation support and exception lists',
      'Scheduled and on-demand reporting',
      'Role-based access to financial data',
    ],
    services: [
      'business-automation',
      'custom-software-development',
      'api-third-party-integrations',
      'admin-dashboards-analytics',
      'erp-systems',
    ],
    faqs: [
      {
        question: 'Does this replace our accounting software?',
        answer:
          'No. Accounting packages do their job well. We build the operational layer around them and remove the manual handover between your systems and theirs.',
      },
      {
        question: 'Can it integrate with the accounting tool we use?',
        answer:
          'Where that tool exposes an API or supports structured import and export, yes. Where it does not, we reduce the handover to a single reviewed step instead of manual re-entry.',
      },
      {
        question: 'Who can see financial data?',
        answer:
          'Only the roles you specify. Access is defined per role, and actions on sensitive records are logged so any change can be traced.',
      },
    ],
    seoTitle: 'Software Solutions for Finance & Accounts Teams | NEXVERR',
    metaDescription:
      'Finance and accounts solutions — structured records, approvals with audit trails, reconciliation support, scheduled reporting and automation of repetitive entry.',
  },
  {
    slug: 'textile-garments',
    name: 'Textile & Garments',
    icon: 'Shirt',
    focus: 'Job work, yarn to dispatch, and buyer orders.',
    headline: 'Textile software that follows the fabric, not the paperwork',
    intro: 'In Erode, Tiruppur and Karur, one order can pass through knitting, dyeing, printing, stitching and packing, often in five different buildings. Software for a textile business has to follow the material through every one of those hands.',
    answer: {
      question: 'What does textile and garment software do?',
      answer:
        'Textile and garment software tracks yarn, fabric and orders by lot, colour and size, including material sent out for job work. It records process loss, calculates piece-rate wages, and shows the cost and stage of each order.',
    },
    challenges: [
      {
        title: 'Material out on job work',
        description:
          'Yarn and fabric leave for dyeing or printing and come back lighter. Without a running balance per job worker, process loss and shortage look the same.',
      },
      {
        title: 'Colour, size and lot multiply everything',
        description:
          'A single style becomes dozens of stock lines. Registers and simple billing tools collapse those into one number that helps nobody.',
      },
      {
        title: 'Order status by phone call',
        description:
          'Merchandisers spend the day asking units for progress, then pass on an answer that was true this morning.',
      },
      {
        title: 'Costing after shipment',
        description:
          'When wages, process charges and trims are added up at the end, the margin on an order is discovered instead of managed.',
      },
    ],
    approach: [
      'We begin with one real order and trace it from enquiry to dispatch: which units it visits, what is issued, what returns, and who signs. The system is designed around those handovers, because that is where material and time go missing.',
      'Stock is held by lot, colour and size from the first entry. Job-work issues and receipts update the balance with each worker, and costs attach to the order as they happen.',
    ],
    capabilities: [
      'Job-work issue, receipt and process-loss tracking',
      'Lot, colour and size-wise stock',
      'Order status from cutting to packing',
      'Yarn, fabric, trims and accessory purchase records',
      'Piece-rate and contract wage calculation',
      'Order-wise costing, GST billing and dispatch documents',
    ],
    services: [
      'manufacturing-software',
      'erp-systems',
      'billing-inventory-systems',
      'custom-software-development',
      'ecommerce-development',
    ],
    faqs: [
      {
        question: 'Which software is suitable for a textile business?',
        answer:
          'A textile business usually needs three connected parts: stock held by lot, colour and size; job-work tracking with a balance for each processor; and order-wise costing with GST billing. A trader may only need the first and last. A manufacturer sending material out for dyeing or stitching needs all three.',
      },
      {
        question: 'Can it track fabric sent to dyeing and printing units?',
        answer:
          'Yes. Each issue is recorded against the job worker, and each receipt reduces their balance. Process loss is recorded separately from shortage, so the two can be questioned separately.',
      },
      {
        question: 'Can we sell to shops and online from the same stock?',
        answer:
          'Yes. Wholesale orders, counter billing and an online store can share one stock record, so a size sold in one place is no longer offered in another.',
      },
    ],
    seoTitle: 'Textile & Garment Software in Erode, Tiruppur | NEXVERR',
    metaDescription:
      'Textile and garment software for Erode, Tiruppur and Karur: job-work tracking, lot, colour and size-wise stock, order costing, piece-rate wages and GST billing.',
  },
  {
    slug: 'agriculture',
    name: 'Agriculture',
    icon: 'Wheat',
    focus: 'Procurement, produce lots and farmer accounts.',
    headline: 'Software for businesses that buy from the field',
    intro: 'Turmeric yards, commission agents, rice mills, input dealers and farm-produce exporters share one challenge: hundreds of small transactions, settled with people who expect the figures to be right on the day.',
    answer: {
      question: 'What software does an agricultural trader need?',
      answer:
        'An agricultural trader needs purchase entry at the weighing point, with weight, grade, deductions and rate on one screen. Farmer ledgers, advances, lot-wise stock and drying loss follow from that entry, so settlement day needs no recalculation.',
    },
    challenges: [
      {
        title: 'Weights and rates written twice',
        description:
          'A lot is weighed at the gate, written on a slip, then copied to a ledger. Each copy is a chance for a disagreement with a farmer.',
      },
      {
        title: 'Quality decided, then forgotten',
        description:
          'Moisture, grade and deductions change the price, but the reason is rarely stored next to the payment.',
      },
      {
        title: 'Advances spread over seasons',
        description:
          'Credit given before harvest is recovered across months, and the outstanding balance lives in one person’s notebook.',
      },
      {
        title: 'Stock that changes by itself',
        description:
          'Produce dries, spoils and is regraded. A stock figure that ignores this is wrong by design.',
      },
    ],
    approach: [
      'We design the purchase entry around the weighing point: supplier, weight, grade, deduction and rate in one short screen, with a receipt the farmer can take away. Everything else is derived from that entry.',
      'Supplier ledgers, advances and settlements stay in the same system. Where staff work in a yard or on a farm, entry is built for a phone and can hold records until a connection returns.',
    ],
    capabilities: [
      'Procurement entry with weight, grade and deductions',
      'Farmer and supplier ledgers with advances',
      'Lot-wise stock with drying and wastage adjustment',
      'Seed, fertiliser and input sales billing',
      'Warehouse and dispatch records',
      'Season-wise purchase and margin reports',
    ],
    services: [
      'billing-inventory-systems',
      'custom-software-development',
      'mobile-app-development',
      'website-development',
      'business-automation',
    ],
    faqs: [
      {
        question: 'Can the system work at a weighing yard with poor internet?',
        answer:
          'Yes, if that is agreed as a requirement at the start. Entries can be stored on the device and sent when the connection returns, with clear marking of what has not yet synced.',
      },
      {
        question: 'Can it connect to an electronic weighbridge?',
        answer:
          'Usually, where the weighbridge indicator provides a serial or network output. We check the exact model before promising it.',
      },
      {
        question: 'Is this suitable for a turmeric or commission business?',
        answer:
          'Yes. Lot numbers, grades, commission, deductions and farmer payments are the core of the design. The rules are set to match how your yard already settles.',
      },
    ],
    seoTitle: 'Agriculture & Procurement Software Tamil Nadu | NEXVERR',
    metaDescription:
      'Agriculture software for traders, mills and input dealers in Tamil Nadu: weighing and procurement entry, farmer ledgers, advances, lot-wise stock and settlements.',
  },
  {
    slug: 'automotive',
    name: 'Automotive',
    icon: 'Car',
    focus: 'Parts, service jobs and vehicle history.',
    headline: 'Automotive software for the counter and the workshop bay',
    intro: 'An auto business answers two questions all day: do you have the part, and when will the vehicle be ready. Software for dealers, garages and battery shops should answer both without a walk to the back.',
    answer: {
      question: 'What software does a garage or parts shop need?',
      answer:
        'A garage needs job cards, vehicle history and service reminders. A parts shop needs lookup by vehicle and brand, serial numbers and warranty records. Both need billing that reduces stock and handles exchange or scrap value.',
    },
    challenges: [
      {
        title: 'One part, many names',
        description:
          'The same item is asked for by vehicle, brand, model code or description. If search needs the exact code, staff stop using it.',
      },
      {
        title: 'Job cards that go missing',
        description:
          'Work agreed at the counter, extra faults found in the bay and the final bill are recorded in three places.',
      },
      {
        title: 'Warranty without evidence',
        description:
          'A claim depends on a serial number and a date of sale that nobody can find eleven months later.',
      },
      {
        title: 'Customers who are never reminded',
        description:
          'Service intervals and battery life are predictable, yet the next visit is left to the customer’s memory.',
      },
    ],
    approach: [
      'We build search around the vehicle. Staff choose a make and model and see what fits, what is on the shelf and what it costs. Serial numbers are captured at the time of sale, so warranty becomes a lookup.',
      'For workshops, the job card is the centre: complaint, parts, labour and approval on one record that turns into the invoice. The vehicle’s history stays with it for the next visit.',
    ],
    capabilities: [
      'Parts lookup by vehicle, brand and code',
      'Serial number and warranty records',
      'Job cards with parts and labour',
      'Vehicle service history',
      'Exchange and scrap-value billing',
      'Service and replacement reminders',
    ],
    services: [
      'billing-inventory-systems',
      'website-development',
      'crm',
      'custom-software-development',
      'mobile-app-development',
    ],
    faqs: [
      {
        question: 'Can a battery shop track warranty by serial number?',
        answer:
          'Yes. The serial number, vehicle and sale date are stored on the invoice, so a warranty query is answered by searching any one of the three.',
      },
      {
        question: 'Can one system handle both spare parts and service?',
        answer:
          'Yes. Parts used on a job card reduce the same stock that the counter sells from, and both reach the customer on one bill.',
      },
      {
        question: 'Do you have automotive work we can look at?',
        answer:
          'Yes. NEXVERR designed and built the website for Sri Aadhi Kumaran Batteries, a battery and automotive business in Erode. The case study is linked on this page.',
      },
    ],
    seoTitle: 'Automotive Shop, Garage & Dealer Software | NEXVERR',
    metaDescription:
      'Automotive software for parts dealers, battery shops and garages: fitment search by vehicle, job cards, serial-number warranty records and service reminders.',
  },
  {
    slug: 'photography',
    name: 'Photography',
    icon: 'Camera',
    focus: 'Portfolios, bookings and client delivery.',
    headline: 'Websites and tools for people who sell moments',
    intro: 'A photography studio is chosen with the eyes and lost in the inbox. The website has to show the work at its best, and the system behind it has to keep dates, deposits and deliveries straight.',
    answer: {
      question: 'What should a photography studio website do?',
      answer:
        'A studio website should show complete stories quickly, state the cities and events covered, and collect the event date with every enquiry. Behind it, a booking calendar, deposits and private client galleries remove most of the back-and-forth.',
    },
    challenges: [
      {
        title: 'Great work, slow pages',
        description:
          'Large images make a portfolio beautiful and unusable. Many visitors leave before the first photograph finishes loading.',
      },
      {
        title: 'Double-booked weekends',
        description:
          'When the calendar is spread across phones, the popular dates are the ones that go wrong.',
      },
      {
        title: 'Selection by message',
        description:
          'Couples send file names in a chat, the list changes twice, and the album is printed from the wrong version.',
      },
      {
        title: 'Prints and gifts as an afterthought',
        description:
          'Frames, albums and gifts can be steady income, but ordering them takes a phone call.',
      },
    ],
    approach: [
      'We treat image delivery as the main engineering task: modern formats, sizes matched to each screen, and layouts that hold their shape while photographs load. The design then stays out of the way.',
      'Behind the site, one calendar holds enquiries, confirmed dates and payments. Client galleries, selections and gift orders are added when the studio’s volume justifies them.',
    ],
    capabilities: [
      'Fast, full-screen portfolio and story pages',
      'Enquiry and date-availability handling',
      'Booking calendar with deposits and balances',
      'Private client galleries and photo selection',
      'Frame, album and gift ordering',
      'Local search setup for city and event type',
    ],
    services: [
      'website-development',
      'ecommerce-development',
      'ui-ux-design',
      'custom-software-development',
      'maintenance-technical-support',
    ],
    faqs: [
      {
        question: 'Will high-quality photographs make our website slow?',
        answer:
          'Not if they are prepared properly. Each image is generated in several sizes and modern formats, and the browser downloads only the one it needs. Off-screen images wait until they are close to view.',
      },
      {
        question: 'Can clients choose their album photographs online?',
        answer:
          'Yes. A private gallery can let a client mark selections and add notes, with a final locked list for your album team.',
      },
      {
        question: 'Can we sell frames and gifts on the same website?',
        answer:
          'Yes. A gift catalogue with photo upload and personalisation options can sit beside the portfolio, sharing one brand and one enquiry inbox.',
      },
    ],
    seoTitle: 'Photography Studio Websites & Booking Software | NEXVERR',
    metaDescription:
      'Websites and booking tools for photography studios: fast full-screen portfolios, date enquiries, deposits, private client galleries and personalised gift orders.',
  },
  {
    slug: 'wholesale-distribution',
    name: 'Wholesale & Distribution',
    icon: 'Package',
    focus: 'Dealer orders, credit limits and routes.',
    headline: 'Distribution software for orders that arrive all day',
    intro: 'A distributor makes a small margin on a large number of transactions. A wrong rate, a missed scheme or a forgotten bill can use up the profit on a whole route.',
    answer: {
      question: 'What does distribution software do?',
      answer:
        'Distribution software connects the field order to the godown and the ledger. Each dealer has a price list, scheme and credit limit, which is checked before the order is accepted. Picking, route dispatch and collections then follow the same record.',
    },
    challenges: [
      {
        title: 'Orders from five directions',
        description:
          'Sales staff, phone, chat and walk-in dealers all place orders, and someone types every one of them again.',
      },
      {
        title: 'A price for every dealer',
        description:
          'Slabs, schemes and special rates are known by one senior person, so billing waits for them.',
      },
      {
        title: 'Credit noticed too late',
        description:
          'Goods go out to a dealer whose earlier bills are still unpaid, because the ledger is a day behind the godown.',
      },
      {
        title: 'Collections without a trail',
        description:
          'Cash and cheques collected on the route are matched to invoices from memory in the evening.',
      },
    ],
    approach: [
      'We set up the price rules first: dealer group, slab, scheme and validity. After that, any order from any channel receives the right rate without asking anyone.',
      'Field staff take orders and record collections on a phone with the dealer’s outstanding balance visible. The godown sees picking lists as orders are approved, and credit limits are checked before dispatch.',
    ],
    capabilities: [
      'Dealer-wise price lists, slabs and schemes',
      'Field sales order and collection app',
      'Credit limits and ageing at order time',
      'Picking, packing and route-wise dispatch',
      'Multi-godown stock and transfers',
      'Dealer, brand and route-wise sales reports',
    ],
    services: [
      'billing-inventory-systems',
      'erp-systems',
      'mobile-app-development',
      'crm',
      'api-third-party-integrations',
    ],
    faqs: [
      {
        question: 'Can dealers place their own orders?',
        answer:
          'Yes. A dealer portal can show their own price list, open orders and outstanding balance, and send orders directly into your approval queue.',
      },
      {
        question: 'Can the system stop billing when a credit limit is crossed?',
        answer:
          'Yes. It can block the bill, or ask for approval from a named person. You choose the rule for each dealer group.',
      },
      {
        question: 'Does it work with Tally or our accounting software?',
        answer:
          'Vouchers can be exported in a format your accounting software imports, or connected directly where it offers an interface. We confirm the method with your accountant before building.',
      },
    ],
    seoTitle: 'Wholesale & Distribution Management Software | NEXVERR',
    metaDescription:
      'Wholesale and distribution software: dealer-wise pricing and schemes, field order and collection app, credit limits, multi-godown stock and route-wise dispatch.',
  },
  {
    slug: 'professional-services',
    name: 'Professional Services',
    icon: 'Briefcase',
    focus: 'Enquiries, engagements and client records.',
    headline: 'Digital systems for firms whose product is expertise',
    intro: 'Consultants, agencies, auditors, legal practices and training providers sell time and judgement. Their website has to earn trust quickly, and their systems should give hours back.',
    answer: {
      question: 'What software helps a professional firm?',
      answer:
        'A professional firm gains most from a website that explains each service clearly, a record of enquiries and engagements, and a client portal for documents. Task deadlines, recurring reminders and time or milestone billing keep the work accountable.',
    },
    challenges: [
      {
        title: 'A website that says what everyone says',
        description:
          'When every firm promises quality and commitment, a visitor has no reason to choose one over another.',
      },
      {
        title: 'Enquiries answered in turn, or not at all',
        description:
          'Messages arrive through forms, calls and referrals, and the follow-up depends on who saw it first.',
      },
      {
        title: 'Documents requested again and again',
        description:
          'The same client papers are collected by chat, email and hand, then searched for at the deadline.',
      },
      {
        title: 'Work done but not billed',
        description:
          'Small additions outside the agreed scope are delivered in good faith and never reach an invoice.',
      },
    ],
    approach: [
      'For the website, we work on the words before the visuals: who you serve, what you do differently, and what happens after someone gets in touch. Design follows that structure.',
      'For operations, we connect enquiry, engagement, documents and invoice so each stage begins with what the last one recorded. Recurring deadlines create their own reminders.',
    ],
    capabilities: [
      'Service pages written for a specific client',
      'Enquiry capture, assignment and follow-up',
      'Client portal for documents and status',
      'Engagement, task and deadline tracking',
      'Time, retainer and milestone billing',
      'Recurring reminders and report generation',
    ],
    services: [
      'website-development',
      'crm',
      'business-automation',
      'custom-software-development',
      'admin-dashboards-analytics',
    ],
    faqs: [
      {
        question: 'Do we need a CRM or just a better website?',
        answer:
          'If enquiries are few, start with the website. If enquiries arrive but go cold, the follow-up process is the problem and a small CRM will help more than a redesign.',
      },
      {
        question: 'Can clients upload documents securely?',
        answer:
          'Yes. A client portal can give each client a private area with role-based access, so files are not scattered through chat threads.',
      },
      {
        question: 'Can it send recurring compliance reminders?',
        answer:
          'Yes. Deadlines can be set once per client and repeat monthly, quarterly or yearly, with reminders to your team and the client.',
      },
    ],
    seoTitle: 'Software & Websites for Professional Services | NEXVERR',
    metaDescription:
      'Websites, CRM and client portals for consultants, agencies, auditors and training firms: clear service pages, enquiry follow-up, documents, deadlines and billing.',
  },
];

export const industryMap = Object.fromEntries(
  industries.map((industry) => [industry.slug, industry]),
) as Record<string, Industry>;

export function getIndustryBySlug(slug: string): Industry | undefined {
  return industryMap[slug];
}

/** Industries that list this service — powers the "Where it is used" block. */
export function getIndustriesForService(serviceSlug: string): Industry[] {
  return industries.filter((industry) => industry.services.includes(serviceSlug));
}
