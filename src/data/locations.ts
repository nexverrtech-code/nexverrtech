import type { Faq } from './faq';

/**
 * Regional pages.
 *
 * The rule: a location gets a page only when there is something true and useful
 * to say about doing business there. There is one office location, Erode. Every
 * other page says plainly that the area is served remotely. Do not add a page
 * by copying another and changing the city name; add it when a project, a
 * customer conversation or real local knowledge gives it its own content.
 *
 * `stage` follows the expansion plan: 1 Erode district, 2 neighbouring
 * districts, 3 Tamil Nadu, 4-5 other states and national.
 */
export interface LocationSector {
  title: string;
  text: string;
  /** Slug from `industries.ts`. */
  industry?: string;
}

export interface Location {
  slug: string;
  name: string;
  region: string;
  stage: 1 | 2 | 3 | 4;
  /** `office` only for a verified place of business. */
  presence: 'office' | 'remote';
  schemaType: 'AdministrativeArea' | 'State' | 'Country';
  headline: string;
  intro: string;
  /** Card line on the index page. */
  summary: string;
  sectors: LocationSector[];
  /** Towns or states, each with a genuine line of its own. */
  places?: { name: string; note?: string }[];
  placesTitle?: string;
  working: string[];
  services: string[];
  faqs: Faq[];
  seoTitle: string;
  metaDescription: string;
}

export const locations: Location[] = [
  {
    slug: 'erode',
    name: 'Erode',
    region: 'Erode district, Tamil Nadu',
    stage: 1,
    presence: 'office',
    schemaType: 'AdministrativeArea',
    headline: 'Software and website development in Erode',
    intro:
      'NEXVERR TECHNOLOGIES is based in Erode. We design websites, build custom software, ERP, billing systems and mobile apps for businesses in the city and across the district, and we can meet you where the work happens.',
    summary: 'Our home district. Meetings at your shop, unit or office.',
    sectors: [
      {
        title: 'Textiles, from loom to showroom',
        text: 'Erode is one of South India’s busiest textile trading centres. Traders need fast billing by lot and size. Manufacturers need to know what is out on job work.',
        industry: 'textile-garments',
      },
      {
        title: 'Turmeric and farm produce',
        text: 'The district is known across India for turmeric, with its own Geographical Indication. Commission, grading and farmer settlements need software that understands lots.',
        industry: 'agriculture',
      },
      {
        title: 'Manufacturing around Perundurai',
        text: 'The SIPCOT estate at Perundurai brings together processing, engineering and food units. Production tracking and maintenance records matter as much as accounts.',
        industry: 'manufacturing',
      },
      {
        title: 'Clinics, gyms and local services',
        text: 'Customers search on a phone before they visit. A clear website, correct contact details and quick replies decide who gets the call.',
        industry: 'healthcare',
      },
    ],
    placesTitle: 'Across Erode district',
    places: [
      { name: 'Erode city', note: 'Textile markets, wholesale trade, clinics and retail' },
      { name: 'Perundurai', note: 'SIPCOT industrial units and educational institutions' },
      { name: 'Bhavani', note: 'Jamakkalam weaving and river-town trade' },
      { name: 'Gobichettipalayam', note: 'Paddy, agriculture and rural commerce' },
      { name: 'Sathyamangalam', note: 'Flower and farm trade below the hills' },
      { name: 'Chennimalai', note: 'Handloom blankets, bedsheets and co-operatives' },
      { name: 'Modakurichi', note: 'Farming and small manufacturing' },
      { name: 'Kodumudi', note: 'Temple visitors and farm supply businesses' },
      { name: 'Anthiyur', note: 'Livestock, farm trade and weekly markets' },
      { name: 'Nambiyur', note: 'Farming, spinning and garment work' },
    ],
    working: [
      'We can visit your unit, shop or office to see how the work runs today.',
      'Reviews happen in person or on a call, whichever is easier for you.',
      'Training is done with the people who will use the system, on your own premises when needed.',
    ],
    services: [
      'website-development',
      'custom-software-development',
      'erp-systems',
      'billing-inventory-systems',
      'mobile-app-development',
      'business-automation',
      'ecommerce-development',
      'ai-ml-solutions',
    ],
    faqs: [
      {
        question: 'Is Nexverr Technologies an Erode company?',
        answer:
          'Yes. NEXVERR TECHNOLOGIES is a software and website development company based in Erode, Tamil Nadu. It works with businesses across the district and also takes on projects remotely in other parts of India.',
      },
      {
        question: 'Can you visit our business in Perundurai, Bhavani or Gobi?',
        answer:
          'Yes. For projects in Erode district we can arrange a visit, especially at the start, when seeing the work in person saves several rounds of questions.',
      },
      {
        question: 'Do you design websites for small shops in Erode?',
        answer:
          'Yes. A small business often needs only a few well-written pages, correct contact details and a WhatsApp button. We scope the site to that and leave room to grow.',
      },
      {
        question: 'Which businesses in Erode have you worked with?',
        answer:
          'NEXVERR designed and built the website for Sri Aadhi Kumaran Batteries in Erode. The founder’s portfolio also includes Xavion Fitness Studio, Zam Zam Pure Water System and Thirupathi Painting Contractors. Each is shown on the Projects page.',
      },
    ],
    seoTitle: 'Software & Web Development Company in Erode | NEXVERR',
    metaDescription:
      'Software company and web designers in Erode for websites, ERP, billing, mobile apps and automation. Serving Perundurai, Bhavani, Gobi and the whole district.',
  },
  {
    slug: 'coimbatore',
    name: 'Coimbatore',
    region: 'Coimbatore district, Tamil Nadu',
    stage: 2,
    presence: 'remote',
    schemaType: 'AdministrativeArea',
    headline: 'Software development for Coimbatore’s makers and service firms',
    intro:
      'Coimbatore builds pumps, motors, castings and textile machinery, and runs a large services economy beside them. We work with Coimbatore businesses remotely from Erode, about 100 km away, with visits arranged for project milestones.',
    summary: 'Pumps, foundries, engineering and professional services.',
    sectors: [
      {
        title: 'Pump, motor and component makers',
        text: 'Bills of material, job orders, test records and dealer warranty claims belong in one system, with serial numbers linking the factory to the field.',
        industry: 'manufacturing',
      },
      {
        title: 'Foundries and machine shops',
        text: 'Heat-wise records, rejection reasons and machine loading give an honest view of the real cost of a casting.',
        industry: 'manufacturing',
      },
      {
        title: 'Hospitals and specialist clinics',
        text: 'Patients travel in from neighbouring districts, so clear treatment pages and dependable appointment booking carry real weight.',
        industry: 'healthcare',
      },
      {
        title: 'Consultants and agencies',
        text: 'In a crowded services market, a distinct website and disciplined enquiry follow-up separate firms that otherwise look alike.',
        industry: 'professional-services',
      },
    ],
    working: [
      'Discovery starts on a video call, using your existing forms and reports.',
      'For factory projects we plan a floor visit before the design is fixed.',
      'You see working software at each phase, not only at the end.',
    ],
    services: ['manufacturing-software', 'erp-systems', 'custom-software-development', 'crm', 'website-development', 'api-third-party-integrations'],
    faqs: [
      {
        question: 'Do you have an office in Coimbatore?',
        answer:
          'No. NEXVERR TECHNOLOGIES is based in Erode and serves Coimbatore remotely, with visits planned around key stages of a project.',
      },
      {
        question: 'Can you connect production software to our existing accounts package?',
        answer:
          'In most cases, yes. If the package supports imports or an interface, approved invoices and purchases can be passed across without retyping. We test this with sample data first.',
      },
    ],
    seoTitle: 'Software Development for Coimbatore Businesses | NEXVERR',
    metaDescription:
      'ERP, manufacturing software, CRM and websites for Coimbatore pump makers, foundries, clinics and service firms. Delivered by NEXVERR from nearby Erode.',
  },
  {
    slug: 'tiruppur',
    name: 'Tiruppur',
    region: 'Tiruppur district, Tamil Nadu',
    stage: 2,
    presence: 'remote',
    schemaType: 'AdministrativeArea',
    headline: 'Garment software for Tiruppur’s knitwear business',
    intro:
      'Tiruppur is India’s knitwear export centre. An order here moves between knitting, dyeing, compacting, cutting, stitching and checking units in days. We build systems that keep the order, the fabric and the cost together. Projects are handled from Erode, about 50 km away.',
    summary: 'Knitwear exporters, processors and job-work units.',
    sectors: [
      {
        title: 'Exporters and buying houses',
        text: 'Time-and-action calendars, sample approvals and purchase orders, with a clear signal when a stage slips behind the shipment date.',
        industry: 'textile-garments',
      },
      {
        title: 'Job-work and processing units',
        text: 'Party-wise inward, process, shade and delivery records, with bills raised from what was actually delivered.',
        industry: 'textile-garments',
      },
      {
        title: 'Domestic brands and wholesalers',
        text: 'Size-set stock, dealer pricing and an online catalogue that shares availability with the warehouse.',
        industry: 'wholesale-distribution',
      },
      {
        title: 'Direct-to-customer labels',
        text: 'A store of your own, where margins and customer data stay with the brand instead of a marketplace.',
        industry: 'ecommerce',
      },
    ],
    working: [
      'We study one live order from enquiry to dispatch before proposing modules.',
      'The first phase usually covers fabric and job-work balances, where the loss is easiest to see.',
      'Unit supervisors test the screens on their own phones.',
    ],
    services: ['manufacturing-software', 'erp-systems', 'billing-inventory-systems', 'ecommerce-development', 'admin-dashboards-analytics', 'mobile-app-development'],
    faqs: [
      {
        question: 'Can garment software track fabric across several job workers?',
        answer:
          'Yes. Each unit has its own running balance of material received, returned and lost in process, so you can see what is still outside and with whom.',
      },
      {
        question: 'Can we begin with one unit instead of the whole company?',
        answer:
          'Yes, and it is often the better choice. One unit proves the workflow with real orders, and the others join once the entries are reliable.',
      },
    ],
    seoTitle: 'Garment & Knitwear Software for Tiruppur | NEXVERR',
    metaDescription:
      'Garment ERP, job-work tracking and online stores for Tiruppur knitwear exporters, processors and brands. Built by NEXVERR, a software company in nearby Erode.',
  },
  {
    slug: 'salem',
    name: 'Salem',
    region: 'Salem district, Tamil Nadu',
    stage: 2,
    presence: 'remote',
    schemaType: 'AdministrativeArea',
    headline: 'Business software and websites for Salem',
    intro:
      'Salem’s economy is unusually varied: steel, sago and starch, silver anklets, handlooms and mango trade, all served by a busy road and rail junction. We work with Salem businesses remotely from Erode, with visits when a project calls for them.',
    summary: 'Steel, sago, silver, handloom and regional retail.',
    sectors: [
      {
        title: 'Steel and hardware traders',
        text: 'Billing by weight and by piece, cut-length stock and rates that change daily, without a calculator beside the computer.',
        industry: 'wholesale-distribution',
      },
      {
        title: 'Sago and food processing',
        text: 'Tuber procurement, yield, grade and bag-wise stock, with settlements linked to the quality recorded at the gate.',
        industry: 'agriculture',
      },
      {
        title: 'Silver and craft workshops',
        text: 'Metal issued to artisans and returned as finished pieces, with weight loss and making charges tracked for each person.',
        industry: 'manufacturing',
      },
      {
        title: 'Colleges and training institutes',
        text: 'Admissions, fees and attendance for institutions that draw students from several districts.',
        industry: 'education',
      },
    ],
    working: [
      'We ask for a week of real bills or registers, and design from those.',
      'Demonstrations use your own items and rates, not sample data.',
      'Support continues by phone and remote access after launch.',
    ],
    services: ['billing-inventory-systems', 'custom-software-development', 'school-college-management', 'website-development', 'erp-systems', 'maintenance-technical-support'],
    faqs: [
      {
        question: 'Can billing software handle both weight and piece rates?',
        answer:
          'Yes. An item can be bought by weight and sold by piece or length, with the conversion stored on the item and stock kept in both units.',
      },
      {
        question: 'Do you provide on-site support in Salem?',
        answer:
          'Most support is handled remotely from Erode. Visits can be arranged for installation, training or issues that need someone at the site.',
      },
    ],
    seoTitle: 'Billing Software & Websites for Salem | NEXVERR',
    metaDescription:
      'Billing, stock and custom software for Salem steel traders, sago units, silver workshops, colleges and retailers, plus business websites. Served from Erode.',
  },
  {
    slug: 'namakkal',
    name: 'Namakkal',
    region: 'Namakkal district, Tamil Nadu',
    stage: 2,
    presence: 'remote',
    schemaType: 'AdministrativeArea',
    headline: 'Transport and poultry software for Namakkal',
    intro:
      'Namakkal feeds and moves the south: it is known for egg production, lorry fleets and truck body building. Both industries run on daily numbers that lose value by the next morning. We serve Namakkal remotely from Erode, the neighbouring district.',
    summary: 'Poultry farms, lorry fleets and body builders.',
    sectors: [
      {
        title: 'Poultry farms and egg traders',
        text: 'Shed-wise production, feed use, mortality and daily egg rates, recorded on a phone and compared across flocks.',
        industry: 'agriculture',
      },
      {
        title: 'Lorry owners and transporters',
        text: 'Trip sheets, diesel, tolls, driver advances and tyre life, so profit is known for each trip and each vehicle.',
        industry: 'logistics',
      },
      {
        title: 'Body building and repair workshops',
        text: 'Material and labour against each chassis, with customer approvals and progress photographs.',
        industry: 'automotive',
      },
      {
        title: 'Schools and coaching centres',
        text: 'Residential schools and exam-focused institutes need fees, hostel and attendance records that parents can check.',
        industry: 'education',
      },
    ],
    working: [
      'Entry screens are planned for drivers and shed supervisors, not only for the office.',
      'We design for weak connections on highways and farms where the project needs it.',
      'Owners receive a daily summary without having to open the system.',
    ],
    services: ['mobile-app-development', 'custom-software-development', 'business-automation', 'billing-inventory-systems', 'admin-dashboards-analytics', 'school-college-management'],
    faqs: [
      {
        question: 'Can software calculate profit for each lorry trip?',
        answer:
          'Yes. Freight, diesel, toll, driver allowance and other costs are entered against the trip, so the balance is available when the trip closes. Vehicle-wise totals include maintenance and tyres.',
      },
      {
        question: 'Can poultry farm staff enter data on a phone?',
        answer:
          'Yes. Daily entry can be reduced to a few numbers per shed on one screen, with Tamil labels if your staff prefer them.',
      },
    ],
    seoTitle: 'Transport & Poultry Farm Software Namakkal | NEXVERR',
    metaDescription:
      'Trip-sheet, fleet and poultry farm software for Namakkal lorry owners, egg producers and body builders. Custom-built by NEXVERR in neighbouring Erode.',
  },
  {
    slug: 'karur',
    name: 'Karur',
    region: 'Karur district, Tamil Nadu',
    stage: 2,
    presence: 'remote',
    schemaType: 'AdministrativeArea',
    headline: 'Home-textile and engineering software for Karur',
    intro:
      'Karur weaves table linen, kitchen textiles and bed covers for buyers around the world, and builds bus bodies for operators across India. Both sell made-to-order products with long specifications. We work with Karur businesses remotely from Erode, about 65 km away.',
    summary: 'Home-textile exporters and bus body builders.',
    sectors: [
      {
        title: 'Home-textile exporters',
        text: 'Buyer specifications, sampling, weaving on contract looms and carton-wise packing lists that match the invoice.',
        industry: 'textile-garments',
      },
      {
        title: 'Bus body builders',
        text: 'A build sheet for every vehicle, covering materials, stages, inspection and changes the operator asks for midway.',
        industry: 'manufacturing',
      },
      {
        title: 'Yarn and fabric merchants',
        text: 'Count-wise stock, broker commission and credit follow-up with weavers.',
        industry: 'wholesale-distribution',
      },
      {
        title: 'Export catalogues online',
        text: 'A clean product website that lets an overseas buyer shortlist designs and request samples.',
        industry: 'ecommerce',
      },
    ],
    working: [
      'We start from one buyer order or one vehicle build and map every document it creates.',
      'Export paperwork is generated from order data, so quantities are typed only once.',
      'Reviews are held online each week during the build.',
    ],
    services: ['manufacturing-software', 'erp-systems', 'website-development', 'custom-software-development', 'business-automation', 'ui-ux-design'],
    faqs: [
      {
        question: 'Can one system handle sampling, production and packing lists?',
        answer:
          'Yes. The approved sample becomes the production specification, and packed cartons are recorded against the order. The packing list and invoice then draw on the same quantities.',
      },
      {
        question: 'Can overseas buyers use the website to request samples?',
        answer:
          'Yes. A buyer can shortlist designs and send one request with quantities and destination, which reaches your team as a structured enquiry.',
      },
    ],
    seoTitle: 'Home Textile & Bus Body Software, Karur | NEXVERR',
    metaDescription:
      'Order, production and packing software for Karur home-textile exporters and bus body builders, with export-ready product websites. Delivered from Erode.',
  },
  {
    slug: 'tamil-nadu',
    name: 'Tamil Nadu',
    region: 'All 38 districts',
    stage: 3,
    presence: 'remote',
    schemaType: 'State',
    headline: 'A software company for businesses across Tamil Nadu',
    intro:
      'NEXVERR TECHNOLOGIES works with businesses anywhere in Tamil Nadu. Our office is in Erode, and other districts are served remotely in Tamil or English, with visits planned when a project needs them.',
    summary: 'Remote delivery to every district, in Tamil or English.',
    sectors: [
      {
        title: 'Local language, local rules',
        text: 'Screens, receipts and websites can carry Tamil alongside English. Several sites in our project directory already do.',
      },
      {
        title: 'GST-ready billing',
        text: 'Invoice formats, tax rates and reports are set up with your accountant and checked before the first real bill.',
        industry: 'retail',
      },
      {
        title: 'Built for ordinary connections',
        text: 'Pages and apps are designed for mid-range phones and variable networks, which is how most customers will use them.',
      },
    ],
    placesTitle: 'Districts we can serve remotely',
    places: [
      'Ariyalur', 'Chengalpattu', 'Chennai', 'Coimbatore', 'Cuddalore', 'Dharmapuri', 'Dindigul', 'Erode',
      'Kallakurichi', 'Kancheepuram', 'Kanniyakumari', 'Karur', 'Krishnagiri', 'Madurai', 'Mayiladuthurai',
      'Nagapattinam', 'Namakkal', 'Nilgiris', 'Perambalur', 'Pudukkottai', 'Ramanathapuram', 'Ranipet',
      'Salem', 'Sivaganga', 'Tenkasi', 'Thanjavur', 'Theni', 'Thoothukudi', 'Tiruchirappalli', 'Tirunelveli',
      'Tirupathur', 'Tiruppur', 'Tiruvallur', 'Tiruvannamalai', 'Tiruvarur', 'Vellore', 'Viluppuram', 'Virudhunagar',
    ].map((name) => ({ name })),
    working: [
      'Calls and demonstrations in Tamil or English.',
      'One written scope, one point of contact and a review at each phase.',
      'Remote training sessions, recorded for new staff.',
    ],
    services: ['website-development', 'custom-software-development', 'erp-systems', 'billing-inventory-systems', 'mobile-app-development', 'maintenance-technical-support'],
    faqs: [
      {
        question: 'Does Nexverr serve businesses outside Erode?',
        answer:
          'Yes. NEXVERR serves businesses across Tamil Nadu and the rest of India remotely. Its only office location is Erode, so other areas are covered by video call, phone and planned visits.',
      },
      {
        question: 'Can the software or website be in Tamil?',
        answer:
          'Yes. Websites, receipts and staff screens can be bilingual. Tell us who will use each one, and we will plan the language around them.',
      },
    ],
    seoTitle: 'Software Company Serving All of Tamil Nadu | NEXVERR',
    metaDescription:
      'Websites, ERP, billing software and mobile apps for businesses in all 38 Tamil Nadu districts. Remote delivery in Tamil or English from our base in Erode.',
  },
  {
    slug: 'india',
    name: 'India',
    region: 'Nationwide, remotely',
    stage: 4,
    presence: 'remote',
    schemaType: 'Country',
    headline: 'Software development across India, delivered remotely',
    intro:
      'A well-defined project does not need to share a city with its developers. NEXVERR TECHNOLOGIES takes on website and software projects across India from its base in Erode, Tamil Nadu, with written scopes, scheduled reviews and software you can try at every stage.',
    summary: 'Remote projects with written scope and staged delivery.',
    sectors: [
      {
        title: 'Growing companies outside the metros',
        text: 'Manufacturers, distributors and retailers who need a system shaped to their process, without a metro-sized agency behind it.',
        industry: 'manufacturing',
      },
      {
        title: 'Founders with a product idea',
        text: 'A first release focused on one type of customer, with the structure to grow into a full platform.',
      },
      {
        title: 'Agencies that need a build partner',
        text: 'Design files turned into fast, accessible, maintainable websites and web applications.',
        industry: 'professional-services',
      },
    ],
    placesTitle: 'States we plan to grow in next',
    places: [
      { name: 'Karnataka', note: 'Product teams, manufacturing and services' },
      { name: 'Kerala', note: 'Hospitality, healthcare and retail' },
      { name: 'Andhra Pradesh', note: 'Agriculture, food processing and education' },
      { name: 'Telangana', note: 'Services, healthcare and start-ups' },
      { name: 'Maharashtra', note: 'Manufacturing, trade and logistics' },
      { name: 'Gujarat', note: 'Textiles, chemicals and wholesale trade' },
      { name: 'Rajasthan', note: 'Textiles, crafts, tourism and stone' },
    ],
    working: [
      'Scope, price and milestones are agreed in writing before work begins.',
      'Weekly reviews are held on a call, with a shared list of decisions.',
      'Code, accounts and data are handed over to your business.',
    ],
    services: ['saas-product-development', 'custom-software-development', 'website-development', 'mobile-app-development', 'api-third-party-integrations', 'ui-ux-design'],
    faqs: [
      {
        question: 'How do you manage a project remotely?',
        answer:
          'We agree a written scope, split it into phases and review working software with you on a regular call. Decisions are recorded in one shared place, so nothing depends on memory.',
      },
      {
        question: 'Do you have offices in other states?',
        answer:
          'No. NEXVERR TECHNOLOGIES has one base, in Erode, Tamil Nadu. Clients in other states are served remotely.',
      },
    ],
    seoTitle: 'Remote Software Development Across India | NEXVERR',
    metaDescription:
      'Custom software, SaaS, websites and apps for businesses across India, delivered remotely by NEXVERR from Erode, with a written scope and staged reviews.',
  },
];

export const locationMap = Object.fromEntries(
  locations.map((location) => [location.slug, location]),
) as Record<string, Location>;
