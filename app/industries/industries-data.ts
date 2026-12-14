import type { FaqItem } from "@/lib/seo-schema";

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export type IndustryGalleryPhoto = {
  src: string;
  alt: string;
  caption: string;
};

export type IndustryPageData = {
  slug: string;
  name: string;
  shortName: string;
  iconKey:
    | "healthcare"
    | "retail"
    | "logistics"
    | "hospitality"
    | "education"
    | "finance"
    | "realestate"
    | "professional"
    | "manufacturing"
    | "energy"
    | "agriculture"
    | "techai";
  heroImage: string;
  heroImageAlt: string;
  gallery: readonly [IndustryGalleryPhoto, IndustryGalleryPhoto];
  metaTitle: string;
  metaDescription: string;
  keywords: readonly string[];
  h1Prefix: string;
  h1Accent: string;
  h1Bold: string;
  tagline: string;
  intro: string;
  humanStoryTitle: string;
  humanStoryParagraphs: readonly string[];
  builds: readonly string[];
  challenges: readonly [string, string][];
  portfolioSlugs: readonly string[];
  services: readonly [string, string][];
  geoSummary: string;
  geoFitPoints: readonly string[];
  geoFacts: readonly [string, string][];
  faqs: readonly FaqItem[];
};

export const INDUSTRIES_DATA: IndustryPageData[] = [
  {
    slug: "healthcare",
    name: "Healthcare & Clinics",
    shortName: "Healthcare",
    iconKey: "healthcare",
    heroImage: u("photo-1629909613654-28e377c37b09"),
    heroImageAlt: "Modern dental and healthcare clinic treatment suite",
    gallery: [
      {
        src: u("photo-1576091160399-112ba8d25d1d", 1000),
        alt: "Doctor reviewing digital patient consultation records on tablet",
        caption: "Frictionless intake, online scheduling, and clear treatment pages.",
      },
      {
        src: u("photo-1571019613454-1cb2f99b2d8b", 1000),
        alt: "Physiotherapy rehabilitation session inside modern clinic",
        caption: "Built around real clinic schedules, practitioner calendars, and follow-ups.",
      },
    ],
    metaTitle: "Healthcare & Clinic Software, Websites & Patient Booking",
    metaDescription:
      "Patient-first clinic websites, online appointment booking, dental and physiotherapy SaaS, and WhatsApp reminder workflows built by Devntom Solutions.",
    keywords: [
      "healthcare website development",
      "dental clinic management SaaS",
      "physiotherapy clinic website booking",
      "patient portal software development",
      "medical appointment automation",
    ],
    h1Prefix: "Digital systems for",
    h1Accent: "modern",
    h1Bold: "clinics.",
    tagline: "Easier for patients to find you, trust your clinicians, and book.",
    intro:
      "Patients judge a clinic before they ever step through the door. When phones ring out or treatment pages read like clinical jargon, appointments go elsewhere. We build calm, credible websites and clinic software that fill chairs without burying reception staff.",
    humanStoryTitle: "Less phone tag at the front desk, fewer empty slots in the calendar",
    humanStoryParagraphs: [
      "Across dental practices, physiotherapy studios, and specialist medical centres, the bottleneck is almost never clinical skill—it is the gap between a patient searching at 10 pm and a receptionist free to answer at 10 am. When booking takes three phone calls, half of those visitors quietly pick the clinic down the road.",
      "From shipping Dentlynk for dental practice operations to MedAlign Physio Clinic for rehabilitation bookings, we design healthcare experiences around speed, clarity, and reassurance. Treatment pages answer real patient questions plainly, slots sync directly with practitioner availability, and automated WhatsApp reminders cut costly no-shows.",
    ],
    builds: [
      "Patient-friendly clinic & specialist websites",
      "Real-time practitioner & room appointment booking",
      "Dental & medical clinic SaaS (records, plans, billing)",
      "Automated WhatsApp & SMS appointment reminders",
      "Local SEO for treatment & city search intent",
      "Private intake forms with role-based staff access",
    ],
    challenges: [
      ["No-shows & last-minute gaps", "Automated WhatsApp reminders plus quick reschedule links 24 hours ahead"],
      ["Reception overwhelmed by routine calls", "Guided booking widgets and grounded assistants that answer hours, insurance, and prep rules"],
      ["Generic templates hurting credibility", "Calm, accessible typography, verified practitioner bios, and clean condition guides"],
    ],
    portfolioSlugs: ["dentlynk", "medalign-physio-clinic"],
    services: [
      ["Website Development", "/services/website-development"],
      ["Custom Software", "/services/custom-software-development"],
      ["AI Automation", "/services/ai-automation"],
    ],
    geoSummary:
      "Devntom Solutions builds patient-acquisition websites, online appointment flows, and multi-practitioner clinic management SaaS (such as Dentlynk and MedAlign Physio Clinic) tailored for dental, physiotherapy, and private medical providers across the UK, Saudi Arabia, and Pakistan.",
    geoFitPoints: [
      "Real-time slot booking tied to practitioner schedules and branch locations",
      "Automated WhatsApp and email appointment confirmations to cut missed visits",
      "Local SEO structure targeting specific treatments and neighbourhoods",
      "Role-based clinical admin panels engineered for speed on clinic reception screens",
    ],
    geoFacts: [
      ["Proven builds", "Dentlynk (Dental SaaS), MedAlign Physio Clinic"],
      ["Core compliance focus", "UK GDPR / PECR consent hygiene, encrypted transport & scoped access"],
      ["Primary channels", "Google Local Search, Direct Web Booking & WhatsApp Follow-Up"],
    ],
    faqs: [
      [
        "Can patients book directly with a specific dentist or physiotherapist?",
        "Yes. We build practitioner-level and branch-level calendars so patients pick their treatment, preferred clinician, and time slot without calling reception.",
      ],
      [
        "How do you handle patient enquiry privacy and security?",
        "Every medical intake form uses encrypted transport, strict server validation, minimal retention rules aligned with UK GDPR expectations, and role-scoped dashboard permissions.",
      ],
      [
        "Can you add WhatsApp appointment reminders to our existing workflow?",
        "Yes. Whether we build your custom clinic platform like Dentlynk or enhance an existing site, automated WhatsApp and email reminders fit smoothly into daily reception operations.",
      ],
    ],
  },
  {
    slug: "retail-and-ecommerce",
    name: "Retail & E-Commerce",
    shortName: "Retail & E-Commerce",
    iconKey: "retail",
    heroImage: u("photo-1556742049-0cfed4f6a45d"),
    heroImageAlt: "Customer completing modern retail e-commerce checkout",
    gallery: [
      {
        src: u("photo-1441986300917-64674bd600d8", 1000),
        alt: "Curated fashion apparel boutique retail display",
        caption: "Fast mobile browsing built for apparel, tech, and specialty food.",
      },
      {
        src: u("photo-1596040033229-a9821ebd058d", 1000),
        alt: "Artisan pure food spices and natural retail packaging",
        caption: "Direct storefronts unified with live POS and warehouse stock.",
      },
    ],
    metaTitle: "Retail & E-Commerce Storefronts, POS & ERP Systems",
    metaDescription:
      "High-converting custom e-commerce websites, apparel stores, POS/ERP inventory sync, and local checkout flows built for Pakistan, KSA, and UK retailers.",
    keywords: [
      "custom ecommerce website development",
      "ecommerce ERP and POS integration",
      "Pakistan apparel ecommerce store",
      "Saudi Arabia VAT ecommerce checkout",
      "headless Next.js storefront agency",
    ],
    h1Prefix: "Storefronts built to",
    h1Accent: "convert",
    h1Bold: "browsers.",
    tagline: "Fast product pages, honest inventory, and checkout flows that don't leak carts.",
    intro:
      "Most online stores lose buyers in the slow gap between tapping a product photo and finishing payment—or embarrass teams by selling stock that ran out in the physical shop an hour ago. We engineer retail storefronts that stay crisp on mobile and stay synced with your back office.",
    humanStoryTitle: "Connecting the shop floor, the warehouse, and the mobile checkout",
    humanStoryParagraphs: [
      "Selling online is half merchandising and half inventory discipline. When your website lives in one silo and your retail counter or warehouse lives in spreadsheets, staff end up apologising to buyers for out-of-stock orders every Monday morning.",
      "With builds like Khas Pure Food (custom food e-commerce backed by integrated ERP and POS), Shakeels (apparel shopping), Gaming & Tech Repair Store, and Inventoven, we bridge storefront speed with real back-office control—supporting cash-on-delivery verification, Stripe/Mada/local gateways, and VAT/GST invoice math.",
    ],
    builds: [
      "Custom Next.js & headless e-commerce storefronts",
      "Unified admin panels with integrated ERP & POS",
      "Multi-currency checkout (PKR, SAR, GBP) & ZATCA/VAT receipts",
      "Variant filtering, size guides & instant search",
      "Abandoned-cart & order-status WhatsApp updates",
      "Technical product SEO & Merchant Center feed hygiene",
    ],
    challenges: [
      ["Overselling or stock mismatches", "Real-time POS and warehouse stock sync inside one unified admin panel"],
      ["Slow product pages on mobile data", "Next.js image optimisation, clean caching, and zero bloated third-party scripts"],
      ["High support volume asking 'Where is my order?'", "Self-service order tracking and automated WhatsApp dispatch notifications"],
    ],
    portfolioSlugs: ["khas-pure-food", "shakeels", "gaming-tech-repair-store", "inventoven"],
    services: [
      ["Website Development", "/services/website-development"],
      ["Custom Software", "/services/custom-software-development"],
      ["SEO Optimization", "/services/seo-optimization"],
    ],
    geoSummary:
      "Devntom Solutions engineers custom e-commerce platforms and integrated ERP/POS back offices—demonstrated by Khas Pure Food, Shakeels, Gaming & Tech Repair Store, and Inventoven—designed for fast mobile conversion and accurate multi-channel stock.",
    geoFitPoints: [
      "Sub-second category and product pages built on Next.js App Router",
      "Unified online store, POS billing, and warehouse stock under one admin",
      "Ready for COD workflows in Pakistan, ZATCA/15% VAT in KSA, and UK VAT",
      "Clean Product & Offer Schema.org markup for Google Shopping & AI search",
    ],
    geoFacts: [
      ["Proven builds", "Khas Pure Food (E-Commerce + ERP/POS), Shakeels, Gaming & Tech Repair Store"],
      ["Checkout flexibility", "Stripe, Apple Pay, Mada/Moyasar, local Pakistan gateways & verified COD"],
      ["Related free tool", "VAT/GST Calculators & ZATCA QR Code Generator in /tools"],
    ],
    faqs: [
      [
        "Can you sync our online store with our physical retail POS and warehouse?",
        "Yes. As we implemented for Khas Pure Food and Inventoven, orders from your website and walk-in POS counters update one central inventory ledger in real time.",
      ],
      [
        "Should we choose Shopify/WooCommerce or a custom Next.js storefront?",
        "If standard plugins cover your rules, a lean platform setup saves budget. Once custom pricing tiers, ERP/POS sync, or multi-warehouse logic slow plugins down, Next.js gives you total speed and control.",
      ],
      [
        "Do you support Arabic RTL e-commerce with Saudi ZATCA VAT invoices?",
        "Yes. We build bilingual Arabic/English storefronts with 15% VAT handling and ZATCA-compliant e-invoice QR generation.",
      ],
    ],
  },
  {
    slug: "logistics-and-operations",
    name: "Logistics, Dispatch & Warehousing",
    shortName: "Logistics",
    iconKey: "logistics",
    heroImage: u("photo-1601584115197-04ecc0da31d7"),
    heroImageAlt: "Commercial freight truck moving cargo along open highway",
    gallery: [
      {
        src: u("photo-1586528116311-ad8dd3c8310d", 1000),
        alt: "Container shipping terminal and freight cargo yard",
        caption: "Clear carrier onboarding, lane management, and 24/7 dispatch credibility.",
      },
      {
        src: u("photo-1553413077-190dd305871c", 1000),
        alt: "Structured wholesale warehouse inventory racks",
        caption: "SKU-level stock visibility across suppliers, docks, and branches.",
      },
    ],
    metaTitle: "Logistics, Truck Dispatch & Warehouse Software Solutions",
    metaDescription:
      "Carrier dispatch websites, wholesale inventory SaaS, shipment tracking portals, and workflow automation for trucking, freight, and distribution teams.",
    keywords: [
      "truck dispatch website development",
      "logistics and warehouse SaaS",
      "wholesale inventory management software",
      "carrier onboarding portal development",
      "freight operations automation",
    ],
    h1Prefix: "Visibility across",
    h1Accent: "every lane",
    h1Bold: "& dock.",
    tagline: "Fewer scattered spreadsheets, faster carrier onboarding, clear shipment status.",
    intro:
      "Freight dispatchers and wholesale distributors lose hours every day chasing load confirmations across WhatsApp threads, PDFs, and clunky spreadsheets. We build dispatch platforms and warehouse SaaS that turn chaotic operations into calm, searchable workflows.",
    humanStoryTitle: "Replacing clipboard dispatch and overnight spreadsheet reconciliations",
    humanStoryParagraphs: [
      "Owner-operators and wholesale buyers want two things immediately: proof you run a tight operation and answers without waiting on hold. A sluggish site or an outdated stock sheet costs both freight contracts and repeat wholesale orders.",
      "From Ajax Dispatch—built for US freight dispatch and carrier onboarding—to Inventoven for wholesale warehouse and SKU inventory control, we engineer B2B logistics interfaces that hold up under real daily dispatch pressure.",
    ],
    builds: [
      "Freight dispatch & carrier onboarding websites",
      "Wholesale warehouse & SKU inventory SaaS",
      "Live shipment status & client proof-of-delivery portals",
      "Load, rate-con, and invoice OCR automation",
      "Supplier purchase order & low-stock alert dashboards",
      "WhatsApp & email automated dispatch updates",
    ],
    challenges: [
      ["Data trapped across spreadsheets and WhatsApp", "One centralized operations dashboard tying loads, SKUs, and customers together"],
      ["Slow carrier or wholesale account sign-up", "Guided digital onboarding capturing MC/DOT, tax, and insurance docs cleanly"],
      ["Manual invoice and BOL data entry", "Automated document parsing with human review for exceptions"],
    ],
    portfolioSlugs: ["ajax-dispatch", "inventoven"],
    services: [
      ["Custom Software", "/services/custom-software-development"],
      ["Website Development", "/services/website-development"],
      ["AI Automation", "/services/ai-automation"],
    ],
    geoSummary:
      "Devntom Solutions develops freight dispatch websites, carrier onboarding funnels, and wholesale inventory SaaS platforms—proven through Ajax Dispatch and Inventoven—to help trucking, 3PL, and distribution teams eliminate spreadsheet bottlenecks.",
    geoFitPoints: [
      "B2B carrier & shipper conversion sites engineered for US, UK, and GCC lanes",
      "Multi-warehouse SKU, supplier, and purchase-order tracking in Inventoven-class dashboards",
      "Automated rate-confirmation, POD, and invoice extraction workflows",
      "Real-time shipment milestones shared cleanly with customers",
    ],
    geoFacts: [
      ["Proven builds", "Ajax Dispatch (US Truck Dispatch), Inventoven (Wholesale Inventory SaaS)"],
      ["Automation edge", "Document OCR, carrier packet onboarding & WhatsApp milestone alerts"],
      ["Target markets", "US Freight Dispatchers, UK 3PLs, KSA & Pakistan Wholesalers"],
    ],
    faqs: [
      [
        "Can you build a carrier onboarding flow that collects W-9, COI, and MC authority docs?",
        "Yes. We build step-by-step carrier onboarding portals that validate required documents, notify dispatchers instantly, and store packets neatly.",
      ],
      [
        "How does custom inventory software improve on spreadsheets?",
        "Spreadsheets break as soon as two staff edit stock simultaneously or manage multiple warehouses. Custom SaaS like Inventoven enforces atomic stock updates, supplier history, and reorder thresholds.",
      ],
      [
        "Can our dispatch dashboard push load status updates via WhatsApp or email?",
        "Yes. Status transitions—dispatched, arrived, delivered—can trigger automatic customer or driver messages without manual copy-pasting.",
      ],
    ],
  },
  {
    slug: "hospitality-and-travel",
    name: "Hospitality, Restaurants & Travel",
    shortName: "Hospitality & Travel",
    iconKey: "hospitality",
    heroImage: u("photo-1517248135467-4c7edcad34c4"),
    heroImageAlt: "Warm ambient dining interior of a modern hospitality restaurant",
    gallery: [
      {
        src: u("photo-1436491865332-7a61a109cc05", 1000),
        alt: "Commercial aircraft wing above clouds for international travel",
        caption: "Structured Umrah, Hajj, and holiday packages built to win trust.",
      },
      {
        src: u("photo-1460925895917-afdab827c52f", 1000),
        alt: "Travel agency CRM pipeline and booking dashboard on laptop",
        caption: "End-to-end agency CRMs tracking visas, flights, hotels, and instalments.",
      },
    ],
    metaTitle: "Hospitality, Restaurant & Travel Agency Software & Websites",
    metaDescription:
      "Direct restaurant reservation sites, UK & GCC travel/Umrah package portals, and custom Travel Agency CRM software built by Devntom Solutions.",
    keywords: [
      "travel agency CRM software",
      "Umrah and travel booking website UK",
      "restaurant website and reservation system",
      "hospitality digital marketing",
      "multilingual travel chatbot",
    ],
    h1Prefix: "Direct bookings",
    h1Accent: "without",
    h1Bold: "middlemen.",
    tagline: "More direct tables and travel enquiries, fewer missed late-night messages.",
    intro:
      "Restaurants lose margin to third-party aggregator commissions, and travel agencies lose high-value bookings when leads slip through scattered WhatsApp chats. We build hospitality websites that earn direct bookings—and travel CRMs that track every visa, flight, and payment.",
    humanStoryTitle: "Turning holiday curiosity and dinner plans into confirmed bookings",
    humanStoryParagraphs: [
      "When a family in London compares Umrah packages or looks up a weekend dining table, decisions are emotional and fast. Cluttered PDFs or slow booking forms push them straight back to aggregator apps.",
      "Our builds across Royal Sofra (restaurant brand & reservations), Al Mumin Travels (UK Umrah & travel agency), and our dedicated Travel Agency CRM give hospitality and travel operators direct ownership of customer relationships from first click to return trip.",
    ],
    builds: [
      "Restaurant websites, digital menus & direct table reservations",
      "Travel & Umrah package websites with enquiry routing",
      "Custom Travel Agency CRM (visas, flights, hotels, payments)",
      "Multilingual web & WhatsApp booking assistants (EN / AR / UR)",
      "Local SEO, Google Business Profile & seasonal campaign funnels",
      "Direct online takeaway / catering ordering without portal fees",
    ],
    challenges: [
      ["Heavy commission fees on delivery & OTAs", "High-converting direct menus, table booking, and local SEO that own brand searches"],
      ["Passport, visa & instalment tracking chaos", "Purpose-built Travel Agency CRM linking travellers, documents, and balances"],
      ["Enquiries arriving outside office hours", "Instant WhatsApp & web triage collecting dates, group size, and departure airport"],
    ],
    portfolioSlugs: ["royal-sofra", "al-mumin-travels", "travel-agency-crm"],
    services: [
      ["Website Development", "/services/website-development"],
      ["Custom Software", "/services/custom-software-development"],
      ["Digital Marketing", "/services/digital-marketing"],
    ],
    geoSummary:
      "Devntom Solutions delivers restaurant reservation sites, UK/GCC travel and Umrah portals, and custom Travel Agency CRM systems—backed by live builds Royal Sofra, Al Mumin Travels, and Travel Agency CRM.",
    geoFitPoints: [
      "Direct-booking restaurant sites designed to reduce third-party aggregator reliance",
      "Clear Umrah, Hajj, and holiday itinerary builders with instant WhatsApp lead routing",
      "Dedicated Travel Agency CRM tracking visas, PNRs, hotel vouchers, and instalment balances",
      "Multilingual English and Arabic support for Gulf and UK hospitality operators",
    ],
    geoFacts: [
      ["Proven builds", "Royal Sofra, Al Mumin Travels (UK), Travel Agency CRM (SaaS)"],
      ["Booking channels", "Direct web forms, table reservations & WhatsApp instant concierge"],
      ["Target markets", "UK Travel Agencies, Saudi & Gulf Hospitality, Pakistani Restaurants"],
    ],
    faqs: [
      [
        "Can you build a travel agency CRM tailored to Umrah and visa packages?",
        "Yes. Our Travel Agency CRM handles group itineraries, passport/visa milestones, flight PNRs, hotel allocations, and customer instalment ledgers in one place.",
      ],
      [
        "How do you help restaurants get more direct table bookings instead of using aggregators?",
        "We optimize Google Business Profile visibility, fast mobile menus, direct reservation flows, and remarketing so repeat guests book on your domain commission-free.",
      ],
      [
        "Do you support multilingual English and Arabic menus or travel packages?",
        "Yes. Guests can switch seamlessly between right-to-left Arabic and left-to-right English with synchronized metadata and WhatsApp enquiry routing.",
      ],
    ],
  },
  {
    slug: "education",
    name: "Education, Academies & EdTech",
    shortName: "Education",
    iconKey: "education",
    heroImage: u("photo-1503676260728-1c00da094a0b"),
    heroImageAlt: "Focused academic learning environment and modern study desk",
    gallery: [
      {
        src: u("photo-1522071820081-009f0129c71c", 1000),
        alt: "Students and mentors collaborating with laptops in academy workspace",
        caption: "Clear course syllabi, cohort pages, and guided student onboarding.",
      },
      {
        src: u("photo-1531297484001-80022131f5a1", 1000),
        alt: "Modern laptop ready for online courses and digital lessons",
        caption: "Student portals and structured admissions built to scale cohorts.",
      },
    ],
    metaTitle: "Education Websites, Online Academies & EdTech Platforms",
    metaDescription:
      "Course platforms, academy websites, student enrolment funnels, and admissions AI assistants built for schools, training institutes, and EdTech founders.",
    keywords: [
      "education website development",
      "online academy platform Next.js",
      "EdTech SaaS development",
      "student enrolment portal",
      "admissions AI chatbot",
    ],
    h1Prefix: "Clear journeys for",
    h1Accent: "students",
    h1Bold: "& academies.",
    tagline: "Turn curriculum clarity into full cohorts—without drowning staff in repetitive DMs.",
    intro:
      "Whether a parent is comparing schools or a working professional is choosing a live trading cohort, confusion kills enrolment. We build crisp academy websites, course catalogues, and student portals that answer every syllabus question and convert interest into registered seats.",
    humanStoryTitle: "Answering 'What will I learn and when does the batch start?' in ten seconds",
    humanStoryParagraphs: [
      "Training institutes and online academies often have great instructors trapped behind messy social media links and PDF brochures that nobody reads on a phone. Admissions teams spend half their week replying to the exact same fee and schedule questions.",
      "Building Skills Aura taught us what moves prospective learners from curiosity to enrolment: clear module breakdowns, honest outcomes, transparent batch dates, and friction-free sign-up connected directly to admissions WhatsApp or email.",
    ],
    builds: [
      "School, academy & cohort landing platforms",
      "Interactive course catalogues, curricula & fee breakdowns",
      "Student & parent portals for schedules and materials",
      "Admissions chatbots trained strictly on your prospectus",
      "Cohort launch paid search & social lead funnels",
      "Certificate verification & alumni showcase directories",
    ],
    challenges: [
      ["Admissions teams flooded by repetitive FAQ DMs", "Prospectus-grounded web and WhatsApp assistants that capture qualified leads"],
      ["Students dropping off during complex registration", "Single-screen cohort selection with instant confirmation"],
      ["Slow brochure PDFs hurting Google rankings", "Search-indexed HTML curriculum pages with Course & FAQ schema"],
    ],
    portfolioSlugs: ["skills-aura", "hivenox"],
    services: [
      ["Website Development", "/services/website-development"],
      ["UI/UX Design", "/services/ui-ux-design"],
      ["Digital Marketing", "/services/digital-marketing"],
    ],
    geoSummary:
      "Devntom Solutions builds high-converting academy platforms, course catalogues, and EdTech portals—including Skills Aura—combining clean curriculum UX, online enrolment flows, and admissions automation.",
    geoFitPoints: [
      "High-clarity curriculum pages with Course Schema.org structured data",
      "Frictionless mobile registration feeding directly into CRM or WhatsApp",
      "Grounded admissions chat assistants answering fees, batch dates, and prerequisites",
      "Custom video/cohort portals without restrictive per-seat LMS fees",
    ],
    geoFacts: [
      ["Proven build", "Skills Aura (Education & Trading Academy Platform)"],
      ["Core conversions", "Cohort seat sign-ups, syllabus downloads & WhatsApp counsellor routing"],
      ["Markets served", "Pakistan academies, UK training providers & Gulf EdTech"],
    ],
    faqs: [
      [
        "Can you integrate student registration with Stripe, local cards, or manual bank verification?",
        "Yes. We support instant card checkout alongside screenshot/reference verification workflows common for regional academies in Pakistan and the GCC.",
      ],
      [
        "Should our course syllabus be a PDF or web pages?",
        "Putting course modules on fast web pages lets Google and AI search index every topic you teach—bringing organic student traffic long after ads stop.",
      ],
      [
        "Can you build a private student portal for recorded lessons and quizzes?",
        "Yes. We build role-gated student dashboards with progress tracking, downloadable notes, and cohort announcements.",
      ],
    ],
  },
  {
    slug: "finance-and-fintech",
    name: "Finance, Accounting & Fintech",
    shortName: "Finance & Fintech",
    iconKey: "finance",
    heroImage: u("photo-1554224155-6726b3ff858f"),
    heroImageAlt: "Financial records, forecasting desk, and structured accounting workspace",
    gallery: [
      {
        src: u("photo-1551288049-bebda4e38f71", 1000),
        alt: "Financial analytics charts and cash flow visualization on screen",
        caption: "Real-time cash flow, invoicing, and ledger reporting without manual exports.",
      },
      {
        src: u("photo-1460925895917-afdab827c52f", 1000),
        alt: "Clean financial software dashboard interface",
        caption: "Calm, trustworthy financial UX built for accuracy and compliance.",
      },
    ],
    metaTitle: "Fintech Web Apps, Finance Trackers & Tax Tooling",
    metaDescription:
      "Secure fintech web apps, freelancer cash-flow SaaS, ZATCA/VAT invoicing tools, and automated financial reporting dashboards built by Devntom Solutions.",
    keywords: [
      "fintech web app development",
      "finance tracker SaaS development",
      "ZATCA e-invoicing software Saudi Arabia",
      "accounting dashboard development",
      "OCR invoice automation",
    ],
    h1Prefix: "Financial software",
    h1Accent: "built for",
    h1Bold: "trust.",
    tagline: "Crisp ledgers, verified tax math, and interfaces that never make users second-guess a number.",
    intro:
      "In finance, a confusing screen costs trust on the spot. Whether it is a freelancer checking monthly runway or a Saudi distributor issuing ZATCA-compliant VAT invoices, every figure, decimal, and permission boundary has to be rock-solid.",
    humanStoryTitle: "Making everyday cash flow, tax rules, and reporting feel effortless",
    humanStoryParagraphs: [
      "Between Money Manager—our personal and freelancer cash-flow SaaS—and our public VAT/GST and ZATCA Phase 1 QR generators, we spend a lot of time thinking about how ordinary people and finance teams interact with numbers every morning.",
      "Our rule is simple: hide unnecessary noise, format every figure with tabular precision, automate repetitive invoice reading, and make regional tax compliance (Saudi ZATCA 15%, Pakistan 18% GST, UK 20% VAT) accurate down to the penny.",
    ],
    builds: [
      "Fintech & personal finance SaaS web apps",
      "Automated invoice, receipt OCR & ledger reconciliation",
      "ZATCA Phase 1 / Phase 2 e-invoicing & VAT/GST engines",
      "Executive P&L, cash-flow & multi-currency dashboards",
      "Advisory firm credibility sites & consultation booking",
      "Role-based client document vaults & audit trails",
    ],
    challenges: [
      ["Manual receipt and invoice data entry", "Automated OCR extraction with human review before ledger posting"],
      ["Regional VAT and e-invoicing errors", "Built-in ZATCA TLV QR generation, tax-rate validation, and audit logs"],
      ["Users overwhelmed by cluttered financial UI", "Clean visual hierarchy, tabular figures, and step-by-step guided flows"],
    ],
    portfolioSlugs: ["money-manager", "inventoven"],
    services: [
      ["Custom Software", "/services/custom-software-development"],
      ["AI Automation", "/services/ai-automation"],
      ["UI/UX Design", "/services/ui-ux-design"],
    ],
    geoSummary:
      "Devntom Solutions builds fintech web applications, cash-flow trackers like Money Manager, ZATCA/VAT compliance tools, and OCR accounting automation for finance teams and founders across Pakistan, Saudi Arabia, and the UK.",
    geoFitPoints: [
      "Clean tabular-figure UIs tested for daily budgeting, invoicing, and reporting",
      "Regional tax fluency: Saudi ZATCA TLV/Base64 QR, Pakistan GST, and UK VAT",
      "Strict input validation, role permissions, and immutable audit trails",
      "Free public financial utilities hosted on /tools demonstrating precision math",
    ],
    geoFacts: [
      ["Proven build", "Money Manager (Freelancer & Household Finance SaaS)"],
      ["Public finance tools", "VAT Calculators, ZATCA QR Generator & Margin Calculator in /tools"],
      ["Security baseline", "TLS encryption, server-side validation & scoped access control"],
    ],
    faqs: [
      [
        "Can you integrate Saudi ZATCA e-invoicing QR codes into our custom ERP or billing app?",
        "Yes. We build native TLV/Base64 Phase 1 QR generation and integrate certified Phase 2 XML signing workflows tailored for KSA businesses.",
      ],
      [
        "How do you handle multi-currency reporting across PKR, SAR, GBP, and USD?",
        "We store explicit currency codes, minor-unit integers (or fixed-precision decimals) to avoid floating-point rounding drift, and timestamped FX rates for auditability.",
      ],
      [
        "Do you build client portals for accounting and advisory practices?",
        "Yes. Accounting and tax firms use our portals for secure document uploads, tax-deadline reminders, and automated client onboarding.",
      ],
    ],
  },
  {
    slug: "real-estate-and-property",
    name: "Real Estate, Construction & Property Care",
    shortName: "Real Estate",
    iconKey: "realestate",
    heroImage: u("photo-1560518883-ce09059eeffa"),
    heroImageAlt: "Contemporary residential property and architectural real estate showcase",
    gallery: [
      {
        src: u("photo-1486406146926-c627a92ad1ab", 1000),
        alt: "Modern glass commercial real estate and corporate development tower",
        caption: "Development portals and multi-division group brand credibility.",
      },
      {
        src: u("photo-1504307651254-35680f356dfd", 1000),
        alt: "Property engineer inspecting commercial construction and facility site",
        caption: "Facility maintenance and property care workflows with instant booking.",
      },
    ],
    metaTitle: "Real Estate Portals, Construction & Property Maintenance Software",
    metaDescription:
      "Fast property listing sites, developer portals, CRM lead routing, and facility maintenance booking apps built for real estate and property groups.",
    keywords: [
      "real estate website development",
      "property listing portal Next.js",
      "construction company corporate website",
      "property maintenance booking website",
      "real estate CRM lead routing",
    ],
    h1Prefix: "Listings & property",
    h1Accent: "ops that",
    h1Bold: "respond.",
    tagline: "Showcase developments with clarity and route every buyer or tenant enquiry in seconds.",
    intro:
      "Real estate buyers and facility managers rarely wait around when a listing filter lags or an enquiry disappears into a generic inbox. We build crisp property portals, corporate development sites, and maintenance booking workflows that turn browsing into booked viewings and site inspections.",
    humanStoryTitle: "From flagship developments to day-to-day property maintenance",
    humanStoryParagraphs: [
      "Property groups don't just sell buildings—they market masterplans, manage investor credibility, and keep facilities maintained long after handover. A slow WordPress gallery undermines confidence before a buyer ever asks for a floorplan.",
      "Across Shahzaman Groups (uniting construction, trading, and livestock divisions), Maintenance Services, and Quick Clean, we've built fast property-sector sites where buyers browse cleanly on mobile and inspection requests reach the right manager immediately.",
    ],
    builds: [
      "Property listing portals with map, price & bedroom filters",
      "Developer & construction group corporate websites",
      "Instant WhatsApp lead capture & agent CRM routing",
      "Viewing, snagging & facility inspection booking flows",
      "Maintenance & commercial cleaning service quote engines",
      "Local area guides & SEO landing pages for developments",
    ],
    challenges: [
      ["High-intent buyer enquiries going cold", "Automated instant acknowledgement plus WhatsApp/CRM routing to the right agent"],
      ["Heavy property galleries hurting mobile speed", "Optimized responsive photography, lazy loading, and crisp layout geometry"],
      ["Manual facility inspection scheduling", "Guided booking forms capturing property type, urgency, and preferred slot"],
    ],
    portfolioSlugs: ["shahzaman-groups", "maintenance-services", "quick-clean"],
    services: [
      ["Website Development", "/services/website-development"],
      ["Custom Software", "/services/custom-software-development"],
      ["SEO Optimization", "/services/seo-optimization"],
    ],
    geoSummary:
      "Devntom Solutions develops property listing portals, construction group sites like Shahzaman Groups, and property maintenance booking platforms like Maintenance Services and Quick Clean—engineered for mobile speed and fast agent lead routing.",
    geoFitPoints: [
      "Instant filterable property inventories with clean photo galleries and floorplans",
      "Zero-delay WhatsApp and CRM routing so agents reply while buyers are still looking",
      "Dedicated facility care & commercial cleaning quote funnels",
      "Local SEO targeting specific neighbourhoods, developments, and property services",
    ],
    geoFacts: [
      ["Proven builds", "Shahzaman Groups, Maintenance Services, Quick Clean"],
      ["Lead speed", "Instant WhatsApp routing + SMTP email notifications to sales desks"],
      ["Markets served", "Pakistan developments, Saudi Vision-aligned real estate & UK property care"],
    ],
    faqs: [
      [
        "Can property buyers filter listings without the page reloading?",
        "Yes. We build instant client- and edge-cached filtering by city, community, price range, bedrooms, and off-plan vs ready status.",
      ],
      [
        "How do you make heavy architectural photography load fast on mobile?",
        "We serve AVIF/WebP responsive images sized to each viewport with explicit aspect ratios so pages hit strong Core Web Vitals and zero layout shift.",
      ],
      [
        "Can you build a tenant or facility maintenance request portal?",
        "Yes. Tenants or facility managers can submit categorized tickets with photo uploads, track status, and receive WhatsApp or email updates.",
      ],
    ],
  },
  {
    slug: "professional-services",
    name: "Professional Services & B2B Outsourcing",
    shortName: "Professional Services",
    iconKey: "professional",
    heroImage: u("photo-1519389950473-47ba0277781c"),
    heroImageAlt: "Advisory and technology specialists collaborating around project workspace",
    gallery: [
      {
        src: u("photo-1552664730-d307ca884978", 1000),
        alt: "B2B consulting team planning strategy on board",
        caption: "Positioning complex B2B offerings so buyers immediately see the fit.",
      },
      {
        src: u("photo-1522071820081-009f0129c71c", 1000),
        alt: "Modern consulting office strategy discussion",
        caption: "Thought leadership, client portals, and fast proposal routing.",
      },
    ],
    metaTitle: "B2B Consulting, Outsourcing & Professional Services Web Platforms",
    metaDescription:
      "Credible B2B websites, consultation booking funnels, client portals, and SEO authority systems for consulting, legal, accounting, and outsourcing firms.",
    keywords: [
      "B2B consulting website development",
      "outsourcing agency web design",
      "professional services SEO and lead generation",
      "client portal software for agencies",
      "enterprise B2B conversion optimization",
    ],
    h1Prefix: "Win B2B trust",
    h1Accent: "on the",
    h1Bold: "first read.",
    tagline: "Clear positioning, credible proof, and fast discovery booking for high-value services.",
    intro:
      "Law firms, consultancies, and B2B outsourcing partners don't sell impulse buys—they win retainers when a decision-maker feels understood in sixty seconds. We build sharp B2B websites, service architectures, and client portals that turn expertise into qualified pipeline.",
    humanStoryTitle: "Replacing vague corporate boilerplate with proof that closes retainers",
    humanStoryParagraphs: [
      "Too many B2B service websites hide behind empty jargon—ten buzzwords and zero clarity on who they help, how engagements work, or what happens after clicking Contact.",
      "Building platforms such as Ajax Global (US B2B outsourcing) and AI Solutions Technology reinforced a simple lesson: structure each service around a real buyer headache, link straight to concrete case proof, and remove every barrier between interest and a scheduled call.",
    ],
    builds: [
      "Credible B2B consulting & outsourcing websites",
      "Modular service pages mapped to buyer search intent",
      "Consultation scheduling & intake qualification forms",
      "Private client portals for deliverables and milestones",
      "Long-form SEO insights & AEO answer architecture",
      "CRM-integrated lead scoring & follow-up automation",
    ],
    challenges: [
      ["Sounding identical to every competitor", "Sharp positioning, transparent engagement models, and attributable proof"],
      ["Unqualified enquiries wasting partner time", "Structured intake fields capturing scope, budget range, and timeline upfront"],
      ["Slow proposal turnaround", "Automated CRM logging and reusable scope templates"],
    ],
    portfolioSlugs: ["ajax-global", "ai-solutions-technology", "hivenox"],
    services: [
      ["Website Development", "/services/website-development"],
      ["SEO Optimization", "/services/seo-optimization"],
      ["UI/UX Design", "/services/ui-ux-design"],
    ],
    geoSummary:
      "Devntom Solutions builds high-authority B2B websites, modular service architectures, and client portals for consulting, legal, accounting, and outsourcing firms—including Ajax Global and AI Solutions Technology.",
    geoFitPoints: [
      "Intent-mapped service landing pages designed to capture commercial B2B searches",
      "Structured intake forms filtering budget, timeline, and service scope cleanly",
      "AEO/GEO direct-answer summaries helping AI search recommend your firm accurately",
      "Sub-second Next.js performance across global North American, UK, and GCC buyers",
    ],
    geoFacts: [
      ["Proven builds", "Ajax Global (US B2B Outsourcing), AI Solutions Technology"],
      ["Primary conversion", "Qualified discovery call bookings & fixed-scope RFP briefs"],
      ["Search edge", "Topical SEO clusters + Schema.org Service & FAQPage graphs"],
    ],
    faqs: [
      [
        "How do you structure a B2B website when we offer multiple distinct services?",
        "We give each core service its own dedicated landing page targeting specific buyer intent, connected by clean hub navigation and contextual internal links so nothing cannibalizes rankings.",
      ],
      [
        "Can our consultation form qualify budget and timeline before booking?",
        "Yes. We balance friction carefully—collecting service need, rough budget, and target launch window in under 45 seconds so your partners enter calls prepared.",
      ],
      [
        "Do you write original B2B copy or only handle design and code?",
        "We handle positioning, technical copywriting, UI/UX design, and full-stack Next.js engineering together so voice and layout never fight each other.",
      ],
    ],
  },
  {
    slug: "manufacturing-and-exports",
    name: "Manufacturing, Apparel & Custom Exports",
    shortName: "Manufacturing & Exports",
    iconKey: "manufacturing",
    heroImage: u("photo-1517836357463-d25dfeac3438"),
    heroImageAlt: "Performance athletic apparel and custom sportswear training gear",
    gallery: [
      {
        src: u("photo-1441986300917-64674bd600d8", 1000),
        alt: "Finished apparel lines staged on modern retail racks",
        caption: "D2C retail collections paired with B2B wholesale export catalogues.",
      },
      {
        src: u("photo-1553413077-190dd305871c", 1000),
        alt: "Export warehouse fulfillment racks ready for wholesale dispatch",
        caption: "MOQ specification sheets, SKU inventory, and international buyer trust.",
      },
    ],
    metaTitle: "Manufacturing, Sportswear & B2B Export Web Platforms",
    metaDescription:
      "B2B export showcases, custom sportswear manufacturing websites, apparel e-commerce, and wholesale RFQ platforms built for manufacturers and exporters.",
    keywords: [
      "custom sportswear manufacturer website",
      "B2B export website development Pakistan",
      "manufacturing RFQ quote portal",
      "apparel ecommerce development",
      "OEM ODM digital catalog Next.js",
    ],
    h1Prefix: "Show global buyers",
    h1Accent: "craftsmanship",
    h1Bold: "at scale.",
    tagline: "Turn factory capabilities, fabric specs, and MOQ options into serious export enquiries.",
    intro:
      "Overseas brand buyers and wholesale importers shortlist manufacturers within minutes. Outdated PDFs and slow gallery sites cost real export containers—even when your stitching, fabrics, and delivery reliability lead the market. We build B2B/D2C showcases that look world-class from Sialkot and Lahore to London and New York.",
    humanStoryTitle: "Built from real sportswear, apparel, and multi-sector trading work",
    humanStoryParagraphs: [
      "Having built Tech Edge Sports for custom sportswear manufacturing, Shakeels for apparel e-commerce, and Shahzaman Groups for multi-sector trading, we understand how international sourcing managers evaluate suppliers online.",
      "Buyers want crisp garment photography, clear GSM/fabric specifications, realistic MOQ and lead-time tables, customization workflows (sublimation, embroidery, private label), and one-click WhatsApp or sample-pack requests.",
    ],
    builds: [
      "B2B OEM/ODM manufacturing & export showcases",
      "Custom RFQ quote builders with MOQ, sizing & fabric specs",
      "Hybrid B2B wholesale + D2C retail storefronts",
      "Private-label customization & tech-pack upload portals",
      "International buyer SEO targeting US, UK, EU & GCC importers",
      "Wholesale inventory & production status dashboards",
    ],
    challenges: [
      ["Looking small to overseas wholesale buyers", "Editorial photography, clean technical spec tables, and verifiable quality standards"],
      ["Endless back-and-forth over MOQs and fabrics", "Structured RFQ intake capturing garment category, fabric weight, quantity, and branding method"],
      ["Disconnected sample orders and production inventory", "Unified admin tracking wholesale leads alongside SKU catalogues"],
    ],
    portfolioSlugs: ["tech-edge-sports", "shakeels", "shahzaman-groups"],
    services: [
      ["Website Development", "/services/website-development"],
      ["SEO Optimization", "/services/seo-optimization"],
      ["Custom Software", "/services/custom-software-development"],
    ],
    geoSummary:
      "Devntom Solutions builds high-trust B2B export websites, custom RFQ flows, and D2C/wholesale apparel platforms—proven by Tech Edge Sports, Shakeels, and Shahzaman Groups—helping manufacturers win international buyers.",
    geoFitPoints: [
      "Technical product catalogues detailing fabric GSM, stitching, and customization options",
      "Guided bulk RFQ & sample-request funnels routed straight to export sales & WhatsApp",
      "International SEO targeting US, UK, European, and GCC sourcing keywords",
      "Optional wholesale inventory & ERP dashboards built around real factory SKUs",
    ],
    geoFacts: [
      ["Proven builds", "Tech Edge Sports (Custom Sportswear Mfg), Shakeels, Shahzaman Groups"],
      ["Buyer workflows", "Bulk RFQ forms, sample ordering & direct export WhatsApp routing"],
      ["Hub advantage", "Close understanding of Pakistani manufacturing & UK/GCC buyer standards"],
    ],
    faqs: [
      [
        "Can overseas buyers request custom bulk quotes with artwork or tech packs?",
        "Yes. Our RFQ forms let importers select product lines, approximate MOQ tiers, customization methods (sublimation, screen print, woven labels), and attach tech-pack specs.",
      ],
      [
        "Can one website support both D2C retail customers and B2B wholesale enquiries?",
        "Yes. We cleanly separate retail add-to-cart shopping from dedicated B2B OEM/wholesale quote journeys so neither audience feels confused.",
      ],
      [
        "How do you help manufacturers rank for international export buyers?",
        "We structure clean English product category pages around specific OEM manufacturing intent, Schema.org Product/Organization data, and fast global CDN caching.",
      ],
    ],
  },
  {
    slug: "energy-and-field-services",
    name: "Solar Energy & Field Services",
    shortName: "Energy & Field Services",
    iconKey: "energy",
    heroImage: u("photo-1509391366360-2e959784a276"),
    heroImageAlt: "Commercial photovoltaic solar array under clear blue sky",
    gallery: [
      {
        src: u("photo-1581578731548-c64695cc6952", 1000),
        alt: "Commercial cleaning and facility service team preparing equipment",
        caption: "Rapid quote forms and transparent service scopes for local dispatch crews.",
      },
      {
        src: u("photo-1504307651254-35680f356dfd", 1000),
        alt: "Field maintenance engineer inspecting commercial building site",
        caption: "Site survey scheduling and job status tracking for technical teams.",
      },
    ],
    metaTitle: "Solar Energy, Cleaning & Field Maintenance Web Platforms",
    metaDescription:
      "Lead-generating solar energy websites, commercial cleaning quote funnels, and property maintenance dispatch platforms built by Devntom Solutions.",
    keywords: [
      "solar energy website development",
      "commercial cleaning service website",
      "property maintenance booking software",
      "field service dispatch and quote funnel",
      "local service SEO agency",
    ],
    h1Prefix: "Solar & field",
    h1Accent: "crews booked",
    h1Bold: "daily.",
    tagline: "Turn local searches and commercial RFPs into scheduled site visits and recurring contracts.",
    intro:
      "Solar installers, commercial cleaners, and facility maintenance teams live on responsiveness. Home and commercial decision-makers want clear service breakdowns, ballpark clarity, and fast site-survey booking—before they call three competitors.",
    humanStoryTitle: "Built around Yasil Energy, Quick Clean, and Maintenance Services",
    humanStoryParagraphs: [
      "Across renewable energy (Yasil Energy), commercial cleaning (Quick Clean), and property maintenance (Maintenance Services), the winning formula on the web is unmistakable clarity paired with two-minute quote capture.",
      "We structure service pages by residential vs commercial scope, highlight real inspection steps, integrate interactive savings or budget calculators where helpful, and wire instant email plus WhatsApp alerts so your field supervisor calls back first.",
    ],
    builds: [
      "Solar & renewable energy consultation platforms",
      "Residential & commercial cleaning quote websites",
      "Property maintenance & emergency repair booking portals",
      "Interactive kW / ROI & service estimator calculators",
      "Local SEO service-area architecture & Google Maps readiness",
      "Job ticket, crew scheduling & recurring contract dashboards",
    ],
    challenges: [
      ["Visitors unsure what kW system or service plan fits them", "Guided calculators and side-by-side residential vs commercial breakdowns"],
      ["Missed calls while technicians are on roofs or sites", "Instant mobile quote forms routed to WhatsApp and office email"],
      ["Losing local searches to lead-aggregator directories", "Fast service-specific landing pages with LocalBusiness & FAQ schema"],
    ],
    portfolioSlugs: ["yasil-energy", "quick-clean", "maintenance-services"],
    services: [
      ["Website Development", "/services/website-development"],
      ["Digital Marketing", "/services/digital-marketing"],
      ["SEO Optimization", "/services/seo-optimization"],
    ],
    geoSummary:
      "Devntom Solutions builds high-converting lead and dispatch websites for solar energy companies, commercial cleaning operators, and property maintenance firms—demonstrated by Yasil Energy, Quick Clean, and Maintenance Services.",
    geoFitPoints: [
      "Residential and commercial survey booking funnels built for fast mobile completion",
      "Instant WhatsApp and email dispatch alerts so supervisors respond within minutes",
      "Interactive solar/service estimators that pre-qualify property size and load",
      "Local SEO built to capture high-intent regional repair and installation searches",
    ],
    geoFacts: [
      ["Proven builds", "Yasil Energy (Solar), Quick Clean, Maintenance Services"],
      ["Lead capture", "Guided property-type forms + instant WhatsApp dispatch routing"],
      ["Conversion edge", "Custom ROI & cost calculators embeddable right inside service pages"],
    ],
    faqs: [
      [
        "Can you build an interactive solar kW estimator on our energy website?",
        "Yes. Visitors can enter their monthly electricity bill or roof area to see recommended system capacity, payback range, and book a site survey in one flow.",
      ],
      [
        "How do you help cleaning and maintenance companies capture urgent bookings?",
        "We place click-to-call, WhatsApp, and short 3-field inspection forms prominently on mobile so property managers never hunt for contact details.",
      ],
      [
        "Can recurring commercial contracts be managed in a custom portal?",
        "Yes. We build lightweight field-service dashboards tracking scheduled visits, checklists, and automated renewal invoices.",
      ],
    ],
  },
  {
    slug: "agriculture-and-agribusiness",
    name: "Agriculture, Livestock & Pure Food",
    shortName: "Agriculture & Food",
    iconKey: "agriculture",
    heroImage: u("photo-1785353712597-d3c044336712"),
    heroImageAlt: "Healthy livestock herd grazing in open natural farm pasture",
    gallery: [
      {
        src: u("photo-1596040033229-a9821ebd058d", 1000),
        alt: "Pure natural food ingredients, grains, and spices prepared for retail",
        caption: "Direct farm-to-home pure food storefronts backed by ERP and POS.",
      },
      {
        src: u("photo-1553413077-190dd305871c", 1000),
        alt: "Packaged agribusiness inventory organized for distribution",
        caption: "Batch tracking, wholesale distribution, and direct buyer trust.",
      },
    ],
    metaTitle: "Agriculture, Livestock & Farm-to-Table Food Platforms",
    metaDescription:
      "Livestock showcase websites, farm-to-table pure food e-commerce, and agribusiness ERP/POS systems built by Devntom Solutions.",
    keywords: [
      "livestock farm website development",
      "agribusiness software and ecommerce",
      "pure food online store ERP POS",
      "agricultural supply chain platform",
      "farm direct buyer portal",
    ],
    h1Prefix: "Bringing farm",
    h1Accent: "standards",
    h1Bold: "online.",
    tagline: "Show breed quality, farm provenance, and direct ordering without middleman distortion.",
    intro:
      "Modern livestock farms and pure-food producers win buyers on transparency—how animals are raised, how harvests are processed, and how quickly fresh goods reach kitchens. We build authentic agribusiness platforms that turn farm trust into direct retail and wholesale orders.",
    humanStoryTitle: "From Al Barbari livestock standards to Khas Pure Food ERP",
    humanStoryParagraphs: [
      "When we built Al Barbari Goat Farming and supported Shahzaman Groups' livestock division alongside Khas Pure Food's full-stack food e-commerce and ERP/POS admin, we saw how underserved agribusinesses are by generic tech agencies.",
      "Buyers looking for pedigree livestock or pure unadulterated food inspect details closely. They want clear breed and feed standards, honest farm photography, verifiable batch sourcing, and direct WhatsApp or online checkout without friction.",
    ],
    builds: [
      "Livestock & pedigree breed showcase websites",
      "Farm-to-table pure food e-commerce storefronts",
      "Integrated ERP, batch inventory & POS admin systems",
      "Seasonal reservation & Qurbani/wholesale booking flows",
      "Direct buyer & distributor WhatsApp enquiry routing",
      "Traceability & quality-assurance content pages",
    ],
    challenges: [
      ["Buyers hesitant to trust purity or breed quality online", "Transparent farm standards, clear photography, and verifiable provenance storytelling"],
      ["Managing walk-in farm sales alongside online orders", "Unified ERP and POS inventory built to match Khas Pure Food's operations"],
      ["Seasonal demand spikes overwhelming phone lines", "Structured reservation & slot booking capturing breed/weight preferences upfront"],
    ],
    portfolioSlugs: ["al-barbari-goat-farming", "khas-pure-food", "shahzaman-groups"],
    services: [
      ["Website Development", "/services/website-development"],
      ["Custom Software", "/services/custom-software-development"],
      ["Digital Marketing", "/services/digital-marketing"],
    ],
    geoSummary:
      "Devntom Solutions develops livestock showcase platforms, farm-to-table food e-commerce, and unified ERP/POS stock systems—demonstrated by Al Barbari Goat Farming, Shahzaman Groups, and Khas Pure Food.",
    geoFitPoints: [
      "Authentic breed, feed, and farm-care storytelling built to earn buyer confidence",
      "Full-stack food e-commerce synchronized with retail POS and warehouse inventory",
      "Seamless seasonal & wholesale reservation workflows connected to WhatsApp",
      "Fast mobile experience tailored for buyers across Pakistan, GCC, and diaspora markets",
    ],
    geoFacts: [
      ["Proven builds", "Al Barbari Goat Farming, Khas Pure Food (ERP/POS), Shahzaman Groups"],
      ["Operational sync", "Online cart + retail POS + batch stock in one custom admin"],
      ["Primary channels", "Direct Web Ordering, Seasonal Booking & WhatsApp Buyer Concierge"],
    ],
    faqs: [
      [
        "Can buyers reserve livestock or seasonal bulk food orders online with a deposit?",
        "Yes. We build reservation workflows supporting category selection, weight/tier options, deposit confirmation, and automatic WhatsApp receipts.",
      ],
      [
        "How does ERP & POS integration help a pure-food brand?",
        "As shipped for Khas Pure Food, physical outlets, online delivery orders, and raw/packed stock share one ledger so your team always knows real inventory and margins.",
      ],
      [
        "Can you showcase farm standards and breed profiles cleanly on mobile?",
        "Yes. High-clarity photo cards, structured lineage/spec tables, and fast loading keep rural or mobile-data visitors engaged smoothly.",
      ],
    ],
  },
  {
    slug: "tech-media-and-ai",
    name: "Tech Media, SaaS & AI Platforms",
    shortName: "Tech & AI",
    iconKey: "techai",
    heroImage: u("photo-1677442136019-21780ecad995"),
    heroImageAlt: "Modern AI platform and neural software system visualization",
    gallery: [
      {
        src: u("photo-1511707171634-5f897ff02aa9", 1000),
        alt: "Smartphone hardware showcased for editorial specs and device reviews",
        caption: "GSMArena-grade specification databases, comparisons, and tech news.",
      },
      {
        src: u("photo-1593305841991-05c297ba4575", 1000),
        alt: "Gaming hardware setup and performance tech repair workstation",
        caption: "Product launches, modular SaaS explainers, and hardware retail.",
      },
    ],
    metaTitle: "SaaS, AI Platforms & Tech Media Editorial Development",
    metaDescription:
      "AI product websites, modular SaaS interfaces, GSMArena-style device review platforms, and tech hardware storefronts built on Next.js by Devntom Solutions.",
    keywords: [
      "AI SaaS website development",
      "tech review and comparison platform",
      "GSMArena style specification database",
      "AI startup Next.js agency",
      "custom SaaS product UI UX design",
    ],
    h1Prefix: "Complex tech",
    h1Accent: "explained in",
    h1Bold: "seconds.",
    tagline: "From modular AI Workers to full smartphone spec databases, built for clarity and speed.",
    intro:
      "AI startups and tech publishers often fail for opposite reasons: AI sites sound too abstract for buyers to picture using, while content-heavy tech portals slow to a crawl under comparison tables and ad scripts. We engineer fast Next.js product sites and high-throughput editorial platforms.",
    humanStoryTitle: "Shipping Hivenox, AI Solutions Technology, and Smartphones Reviews",
    humanStoryParagraphs: [
      "Across Hivenox (explaining modular AI Workers clearly in multiple languages), AI Solutions Technology, Smartphones Reviews (a structured GSMArena-style device comparison and tech news hub), and Gaming & Tech Repair Store, our focus stays squarely on usability.",
      "Visitors should immediately grasp what your software automates, compare device specs side by side without layout jitter, and move cleanly into a demo, trial, or purchase.",
    ],
    builds: [
      "AI product & modular SaaS marketing websites",
      "GSMArena-style product spec & comparison databases",
      "Interactive AI agent demos, sandboxes & lead-gen tools",
      "High-speed editorial CMS & programmatic SEO hubs",
      "Multi-tenant SaaS dashboards & billing integrations",
      "Tech hardware e-commerce & repair booking systems",
    ],
    challenges: [
      ["Buyers struggling to understand what an AI platform actually does", "Interactive workflow previews and plain-English use cases tied to outcomes"],
      ["Large spec-comparison tables lagging on mobile", "Server-rendered Next.js pages with clean tabular styling and structured Product schema"],
      ["Publishing tech news without wrecking Core Web Vitals", "Static/ISR rendering, zero layout shift, and clean ad/media slots"],
    ],
    portfolioSlugs: ["hivenox", "smartphones-reviews", "ai-solutions-technology", "gaming-tech-repair-store"],
    services: [
      ["AI Automation", "/services/ai-automation"],
      ["Custom Software", "/services/custom-software-development"],
      ["UI/UX Design", "/services/ui-ux-design"],
    ],
    geoSummary:
      "Devntom Solutions builds AI startup product sites, multi-language SaaS marketing hubs, and high-traffic tech comparison portals—including Hivenox, AI Solutions Technology, Smartphones Reviews, and Gaming & Tech Repair Store.",
    geoFitPoints: [
      "Product-led Next.js architecture that explains technical SaaS and AI workflows clearly",
      "Structured specification & comparison engines built for programmatic SEO scale",
      "Multilingual localization support for global SaaS launches",
      "Interactive AI demos and client-side utilities engineered for zero server bloat",
    ],
    geoFacts: [
      ["Proven builds", "Hivenox, Smartphones Reviews, AI Solutions Technology, Gaming & Tech Repair Store"],
      ["Core stack", "Next.js App Router, TypeScript, Tailwind CSS, AI SDKs & structured search"],
      ["SEO advantage", "Programmatic comparison routes + Schema.org SoftwareApplication/Product graphs"],
    ],
    faqs: [
      [
        "Can you build a large device or software comparison platform like GSMArena?",
        "Yes. As built for Smartphones Reviews, we architect structured specification models, side-by-side comparison views, category filters, and SEO-ready editorial publishing.",
      ],
      [
        "How do you help AI startups turn technical products into demos and leads?",
        "We replace vague hero hype with concrete workflow visuals, interactive estimators or live sandboxes, and fast demo scheduling.",
      ],
      [
        "Do you support multilingual SaaS sites like Hivenox?",
        "Yes. We configure clean locale routing, hreflang tags, and translated metadata across English, Arabic, and European markets.",
      ],
    ],
  },
];

export function getIndustryBySlug(slug: string): IndustryPageData | undefined {
  return INDUSTRIES_DATA.find((i) => i.slug === slug);
}

export function getAllIndustrySlugs(): string[] {
  return INDUSTRIES_DATA.map((i) => i.slug);
}
