/**
 * Case-study content, one entry per project in `projects.ts`.
 *
 * `decisions`, `functions`, `pages`, `type`, `colours` and `tech` describe what
 * can be seen on the live website. They were read from the site itself on
 * 22 December 2026, so they state facts about the product and make no claim
 * about results. `challenge`, `solution` and `experience` exist only where the
 * company has already published a verified case study.
 */
export interface ProjectStory {
  about: string;
  challenge?: string[];
  solution?: string[];
  experience?: string[];
  decisions: { title: string; text: string }[];
  functions: string[];
  pages: string[];
  type: { font: string; use: string }[];
  colours: { name: string; hex: string }[];
  tech: string[];
}

/** The day the live sites were last reviewed for this file. */
export const STORIES_REVIEWED = '2026-12-22';

export const projectStories: Record<string, ProjectStory> = {
  'flintora': {
    about: 'Flintora is a branding, website design and digital marketing studio in Dharmapuri, Tamil Nadu. Its website introduces nine disciplines, from brand identity to automation, without letting the list become the story.',
    decisions: [
      { title: 'One idea on the first screen', text: 'The home page opens on a single sentence and a single spark. Everything else waits until the visitor scrolls.' },
      { title: 'Orange is used once per view', text: 'On a near-black ground, the accent marks the next action and very little else, so it never competes with itself.' },
      { title: 'Process as reassurance', text: 'Eight plainly worded steps explain how an engagement runs, answering the question a first-time client is slow to ask.' },
    ],
    functions: [
      'Nine service pages with their own overview',
      'Portfolio and insights sections',
      'Industry and technology listings',
      'Project enquiry and conversation paths',
    ],
    pages: ['Home', 'Work', 'Insights', 'Process', 'About', 'Contact'],
    type: [
      { font: 'Konexy', use: 'Display headings' },
      { font: 'Sora', use: 'Body and interface' },
    ],
    colours: [
      { name: 'Carbon', hex: '#040404' },
      { name: 'Bone', hex: '#ECEBE8' },
      { name: 'Spark', hex: '#FF800D' },
      { name: 'Ash', hex: '#B8B8B8' },
    ],
    tech: ['React', 'Tailwind CSS', 'Cloudflare delivery'],
  },
  'cricbook': {
    about: 'CRICBOOK books sports venues by the slot. A team can take a whole slot, book half and be matched with an opponent, or join a team that is already waiting. Grounds list their own slots and prices.',
    decisions: [
      { title: 'Search before anything else', text: 'City, date, time and ball type sit in the first screen, because a player arrives knowing when they want to play.' },
      { title: 'Half a slot is a real product', text: 'The hardest part of a weekend match is finding another team. Booking half a slot turns that problem into a listing others can join.' },
      { title: 'The owner has a front door too', text: 'Ground owners get their own section covering calendars, check-in and settlements, instead of a footnote on a player-first site.' },
    ],
    functions: [
      'Venue search by city, date, time and type',
      'Half-slot booking with opponent matching',
      'Split payment through Razorpay',
      'Entry passes with QR check-in',
      'Tournament listings and results',
      'Ground owner listings and calendar',
      'Installable web app',
    ],
    pages: ['Book a venue', 'Tournaments', 'Match fees', 'List your ground', 'Account'],
    type: [
      { font: 'Manrope', use: 'Headings and figures' },
      { font: 'Inter', use: 'Body and interface' },
    ],
    colours: [
      { name: 'Chalk', hex: '#F8F7F2' },
      { name: 'Pitch', hex: '#173F32' },
      { name: 'Outfield', hex: '#27865C' },
      { name: 'Sand', hex: '#D8C49A' },
    ],
    tech: ['React', 'Tailwind CSS', 'Razorpay payments', 'Progressive web app', 'Cloudflare delivery'],
  },
  'kongu-nila-matrimony': {
    about: 'Kongu Nila Matrimony is a matrimony service in Tamil Nadu. NEXVERR TECHNOLOGIES developed its matrimony website and digital platform.',
    challenge: [
      'Matrimony is a trust category before it is a technology category. Families are handing over something personal, often on behalf of someone else, and they decide whether a service is serious within a few seconds of landing on it.',
      'That put the weight of the project on clarity and composure: the platform had to present the service properly, be unambiguous about how to make contact, and hold up on the mid-range phones most of its visitors use.',
    ],
    solution: [
      'We designed the platform around how a family actually approaches a matrimony service — read, judge, then reach out — and kept the interface calm enough that nothing on screen competes with that.',
      'Layout, typography and spacing carry the credibility here, so the design work went into restraint rather than decoration. The build is responsive throughout and structured so pages stay fast on ordinary mobile connections.',
    ],
    experience: [
      'The engagement began with the service itself: who uses it, what they are trying to do, and what a family needs to see before it makes contact.',
      'Design, build, testing and deployment followed from that, reviewed at each stage against real usage rather than a specification written up front. The platform continues to be supported after launch.',
    ],
    decisions: [
      { title: 'Contact is a conversation, not a sign-up', text: 'Two clear paths, call or send an enquiry, replace the registration wall most matrimony sites put first.' },
      { title: 'Three steps, in plain words', text: 'Reach out, family discussion, connect. The process is short enough to explain to a parent across a table.' },
      { title: 'Tamil is one tap away', text: 'The language switch sits in the header beside the main action, not in a footer.' },
    ],
    functions: [
      'English and Tamil interface',
      'Light and dark display modes',
      'Enquiry form and direct contact',
      'How-it-works and FAQ sections',
    ],
    pages: ['Home', 'About us', 'How it works', 'FAQ', 'Contact us'],
    type: [
      { font: 'Cormorant Garamond', use: 'Headings' },
      { font: 'Noto Sans Tamil', use: 'Bilingual body text' },
    ],
    colours: [
      { name: 'Night', hex: '#17090D' },
      { name: 'Silk', hex: '#FFF7EA' },
      { name: 'Turmeric', hex: '#E8D39A' },
      { name: 'Kumkum', hex: '#7A1C2E' },
    ],
    tech: ['React', 'Tailwind CSS', 'Vercel hosting'],
  },
  'sri-nagaraja-temple': {
    about: 'The Sri Nagaraja Temple website brings temple services, horoscope guidance, charities and membership into one bilingual platform, with consultation booking as its main action.',
    decisions: [
      { title: 'Booking stays in reach', text: 'The consultation button sits in the header on every page, so a devotee never has to go looking for it.' },
      { title: 'Services grouped by intention', text: 'Darshan, pooja, charity and membership are separate paths, matching how people describe what they came for.' },
      { title: 'Gold on white', text: 'The palette borrows from temple metalwork and keeps the background quiet, which leaves long text readable.' },
    ],
    functions: [
      'English and Tamil interface',
      'Consultation booking path',
      'Zodiac sign explorer',
      'Temple services and sevas',
      'Charities and membership sections',
    ],
    pages: ['Home', 'About', 'Services', 'Charities', 'Membership', 'Contact'],
    type: [
      { font: 'Playfair Display', use: 'Headings' },
      { font: 'Poppins', use: 'Body and interface' },
    ],
    colours: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Ink', hex: '#111111' },
      { name: 'Gold', hex: '#C9A227' },
      { name: 'Stone', hex: '#555555' },
    ],
    tech: ['React', 'Cloudflare Workers'],
  },
  'studioz-d': {
    about: 'Studioz D photographs weddings, portraits and films, then turns those images into frames, engravings and gifts. The website treats the two as halves of one promise.',
    decisions: [
      { title: 'The photograph gets the whole screen', text: 'The opening image runs edge to edge with the interface reduced to thin lines, because the work is the argument.' },
      { title: 'Two worlds, one switch', text: 'Photography and gifts share a header toggle, so each audience gets a full site without a second domain.' },
      { title: 'Work shown as stories', text: 'Selected shoots open as stories rather than a grid of thumbnails, which is how couples actually look at them.' },
    ],
    functions: [
      'Photography and gifts sections',
      'Story pages for selected shoots',
      'Personalised gift catalogue',
      'Journal and FAQ',
      'WhatsApp and enquiry actions on mobile',
    ],
    pages: ['Photography', 'Gifts', 'Works', 'About', 'Journal', 'Contact'],
    type: [
      { font: 'Cormorant Garamond', use: 'Headings' },
      { font: 'Manrope', use: 'Body and interface' },
    ],
    colours: [
      { name: 'Paper', hex: '#FDFBF7' },
      { name: 'Linen', hex: '#F1EADF' },
      { name: 'Shadow', hex: '#14110F' },
      { name: 'Lagoon', hex: '#30A4A9' },
    ],
    tech: ['React', 'Tailwind CSS', 'Google Analytics', 'Cloudflare delivery'],
  },
  'xavion-fitness-studio': {
    about: 'Xavion Fitness Studio is a premium fitness and training centre in Thindal, Erode. Its website explains the programmes, shows the floor and hands the conversation to WhatsApp.',
    decisions: [
      { title: 'Coaching before equipment', text: 'The first message is about how members train. The machine list comes later, for the people who want it.' },
      { title: 'Each programme answers who it is for', text: 'Strength, cardio, HIIT and functional training each state who they suit and what is included.' },
      { title: 'No invented prices', text: 'Pricing and timings are left to a direct conversation instead of a table that would go stale.' },
    ],
    functions: [
      'Eight training programme sections',
      'Equipment listing by zone',
      'WhatsApp and call actions',
      'Frequently asked questions',
    ],
    pages: ['Home', 'Services', 'Equipment', 'Contact'],
    type: [
      { font: 'Manrope', use: 'Headings' },
      { font: 'Instrument Serif', use: 'Accent words' },
      { font: 'Inter', use: 'Body and interface' },
    ],
    colours: [
      { name: 'Floor', hex: '#171814' },
      { name: 'Chalk', hex: '#F7F4EC' },
      { name: 'Brass', hex: '#C7A76A' },
      { name: 'Olive', hex: '#22231F' },
    ],
    tech: ['React', 'Tailwind CSS', 'Cloudflare delivery'],
  },
  'zam-zam-pure-water-system': {
    about: 'Zam Zam Pure Water System sells, installs and services RO water purifiers from Poondurai Road, Erode. The website works as a showroom first and a service desk second.',
    decisions: [
      { title: 'Products staged like objects', text: 'Purifiers are lit and framed the way appliances rarely are, with their colour finishes shown beside them.' },
      { title: 'The drop explains the machine', text: 'A six-stage walk-through follows water from sediment filter to glass, so buyers know what they are comparing.' },
      { title: 'Mobile gets its own bar', text: 'On a phone, call, WhatsApp and book stay fixed at the bottom of the screen.' },
    ],
    functions: [
      'Product catalogue with colour finishes',
      'Six-stage purification explainer',
      'Service and installation booking path',
      'English and Tamil interface',
      'Location-specific service pages',
    ],
    pages: ['Home', 'Products', 'Services', 'Installation', 'About', 'Contact'],
    type: [
      { font: 'Cormorant Garamond', use: 'Headings' },
      { font: 'Jost', use: 'Body and interface' },
      { font: 'Marcellus', use: 'Brand lettering' },
    ],
    colours: [
      { name: 'Cloud', hex: '#FAF9F6' },
      { name: 'Deep navy', hex: '#202657' },
      { name: 'Champagne', hex: '#C6AD7C' },
      { name: 'Slate', hex: '#5F6688' },
    ],
    tech: ['React', 'Tailwind CSS', 'Cloudflare delivery'],
  },
  'sri-aadhi-kumaran-batteries': {
    about: 'Sri Aadhi Kumaran Batteries is a battery and automotive business operating in Erode, Tamil Nadu. NEXVERR TECHNOLOGIES designed and built the business website that carries its presence online.',
    challenge: [
      'A business like this is chosen close to home, and the decision is usually made on a phone — while someone is standing next to a vehicle that will not start. Whatever they find at that moment is the business, as far as they are concerned.',
      'So the brief was narrow and unforgiving: the site had to load quickly on a mobile connection, say plainly what the business does and where it is, and make getting in touch the easiest thing on the page. Anything that got between those three things was scope to be cut.',
    ],
    solution: [
      'We structured the site around that one path — understand the business, then reach it — and designed the pages so a visitor arriving on any of them can do both without scrolling to hunt for it.',
      'The build is responsive by default rather than adapted afterwards: the phone layout was designed first, because that is where the site is actually used. Content is written in plain language, headings describe what is under them, and contact details sit where a thumb already is.',
    ],
    experience: [
      'We started where we always start — with how the business actually operates and what a customer needs from it — before a single page was designed.',
      'From there the work ran through design, build, testing across real devices, and deployment, with the site reviewed against how it is used rather than how it looks in a mockup. It remains supported after launch.',
    ],
    decisions: [
      { title: 'Phone number in the header', text: 'Someone with a dead battery wants a voice, so the number is visible before anything is scrolled.' },
      { title: 'Browse by vehicle, then by brand', text: 'Car, bike, truck, tractor, inverter and solar each lead to their own range, because buyers know their vehicle better than a model code.' },
      { title: 'Service sits beside the product', text: 'Replacement, load testing and jump-start help are listed with the batteries, not hidden on a separate page.' },
    ],
    functions: [
      'Battery catalogue by vehicle type and brand',
      'Product and service enquiry',
      'Battery service booking path',
      'Brand pages for Amaron, Exide and SF Sonic',
      'Direct call and WhatsApp actions',
    ],
    pages: ['Home', 'About us', 'Products', 'Brands', 'Services', 'Contact us'],
    type: [
      { font: 'System UI', use: 'Headings and body' },
    ],
    colours: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Ink', hex: '#0F172A' },
      { name: 'Terminal red', hex: '#DC2626' },
      { name: 'Mist', hex: '#F7F9F7' },
    ],
    tech: ['React', 'Tailwind CSS', 'Cloudflare delivery'],
  },
  'thirupathi-painting-contractors': {
    about: 'Thirupathi Painting Contractors handles interior and exterior painting, putty and polish work in and around Erode. The website is shaped like an interiors magazine and ends in a quote request.',
    decisions: [
      { title: 'Show the change, not the claim', text: 'A before-and-after slider lets visitors drag across a wall and judge the finish for themselves.' },
      { title: 'Sample images are labelled', text: 'Representative photographs carry a visible tag, so nobody mistakes them for finished jobs.' },
      { title: 'Four services, no more', text: 'Interior, exterior, putty and polish each get a clear page instead of a long undifferentiated list.' },
    ],
    functions: [
      'Before-and-after comparison slider',
      'Four service pages',
      'English and Tamil interface',
      'Quote request and WhatsApp enquiry',
      'Colour mood explorer',
    ],
    pages: ['Home', 'Services', 'Our works', 'Contact'],
    type: [
      { font: 'Cormorant Garamond', use: 'Headings' },
      { font: 'Manrope', use: 'Body and interface' },
    ],
    colours: [
      { name: 'Forest', hex: '#142A25' },
      { name: 'Plaster', hex: '#F5F0E7' },
      { name: 'Brass', hex: '#D5B779' },
    ],
    tech: ['React', 'Cloudflare delivery'],
  },
  'dr-marudhamani-dental-clinic': {
    about: 'Dr. C. Marudhamani Dental Clinic provides dental care and oral surgery in Erode. The clinic website is paired with a separate professional profile for Dr. C. Marudhamani, a consultant oral and maxillofacial surgeon.',
    decisions: [
      { title: 'The tooth is the interface', text: 'An anatomical cross-section labels enamel, pulp and nerve as the visitor scrolls, which explains treatment before any treatment page does.' },
      { title: 'Two sites, two readers', text: 'Patients get the clinic site. Colleagues and institutions get a quieter profile with qualifications and a one-page summary.' },
      { title: 'Consent asked properly', text: 'Analytics cookies are optional, with accept and decline given equal weight.' },
    ],
    functions: [
      'Scroll-led tooth anatomy',
      'Treatment and doctor pages',
      'Appointment request path',
      'Patient guide',
      'Separate surgeon profile with journal',
    ],
    pages: ['About', 'Doctors', 'Treatments', 'Technology', 'Patient guide', 'Contact'],
    type: [
      { font: 'Sora', use: 'Headings' },
      { font: 'Inter', use: 'Body and interface' },
    ],
    colours: [
      { name: 'Porcelain', hex: '#F7F5F0' },
      { name: 'Deep teal', hex: '#183448' },
      { name: 'Sage', hex: '#4F7C76' },
    ],
    tech: ['Next.js', 'React', 'Tailwind CSS'],
  },
};
