import type { Project } from "./ProjectsClient";

const u = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

export const projects: Project[] = [
  {
    slug: "ajax-dispatch",
    title: "Ajax Dispatch",
    category: "Websites & Business Platforms",
    industry: "Truck Dispatch & Logistics (US)",
    summary:
      "Corporate dispatch platform showcasing carrier onboarding, lane management, and 24/7 freight dispatch services.",
    tags: ["Next.js", "Logistics", "B2B Website"],
    url: "https://ajaxdispatch.com",
    image: u("photo-1601584115197-04ecc0da31d7"),
  },
  {
    slug: "al-mumin-travels",
    title: "Al Mumin Travels",
    category: "Websites & Business Platforms",
    industry: "Travel & Umrah Agency (UK)",
    summary:
      "Travel and pilgrimage booking website with structured package showcases and fast enquiry routing for UK travellers.",
    tags: ["Travel", "UK", "Enquiry Funnel"],
    url: "https://almumintravels.co.uk",
    image: u("photo-1436491865332-7a61a109cc05"),
  },
  {
    slug: "medalign-physio-clinic",
    title: "MedAlign Physio Clinic",
    category: "Websites & Business Platforms",
    industry: "Healthcare & Physiotherapy Clinic",
    summary:
      "Patient-first physiotherapy clinic website designed for treatment clarity, local search visibility, and appointment booking.",
    tags: ["Healthcare", "Booking", "Local SEO"],
    url: "https://medalignphysio.com",
    image: u("photo-1571019613454-1cb2f99b2d8b"),
  },
  {
    slug: "ajax-global",
    title: "Ajax Global",
    category: "Websites & Business Platforms",
    industry: "US B2B Outsourcing",
    summary:
      "B2B outsourcing website built with modular service pages, clear conversion paths, and responsive layout architecture.",
    tags: ["B2B", "Outsourcing", "Website"],
    url: "https://ajaxglobal.com",
    image: u("photo-1519389950473-47ba0277781c"),
  },
  {
    slug: "al-barbari-goat-farming",
    title: "Al Barbari Goat Farming",
    category: "Websites & Business Platforms",
    industry: "Livestock & Agriculture",
    summary:
      "Brand and breed showcase website highlighting livestock care, farm standards, and direct buyer enquiries.",
    tags: ["Agriculture", "Livestock", "Website"],
    url: "https://albarbarigoatfarming.com",
    image: u("photo-1785353712597-d3c044336712"),
  },
  {
    slug: "royal-sofra",
    title: "Royal Sofra",
    category: "Websites & Business Platforms",
    industry: "Restaurant & Hospitality",
    summary:
      "Hospitality website presenting signature menus, dining atmosphere, and direct reservation enquiries.",
    tags: ["Hospitality", "Restaurant", "Website"],
    url: "https://royalsofra.com",
    image: u("photo-1517248135467-4c7edcad34c4"),
  },
  {
    slug: "shahzaman-groups",
    title: "Shahzaman Groups",
    category: "Websites & Business Platforms",
    industry: "Multi-Sector Business Group",
    summary:
      "Corporate group portal uniting general trading, livestock, and construction divisions under one brand presence.",
    tags: ["Multi-Brand", "Corporate", "Website"],
    url: "https://shahzamangroups.com",
    image: u("photo-1486406146926-c627a92ad1ab"),
  },
  {
    slug: "skills-aura",
    title: "Skills Aura",
    category: "Websites & Business Platforms",
    industry: "Education & Trading Academy",
    summary:
      "Conversion-focused education platform presenting structured trading courses, curriculum highlights, and student sign-ups.",
    tags: ["Education", "EdTech", "Landing Page"],
    url: "https://skills-aura.vercel.app/",
    image: u("photo-1503676260728-1c00da094a0b"),
  },
  {
    slug: "hivenox",
    title: "Hivenox",
    category: "Websites & Business Platforms",
    industry: "AI Services & Modular Workers",
    summary:
      "Product website for an AI marketing and automation platform explaining modular AI Workers clearly.",
    tags: ["AI Platform", "SaaS", "Multilingual"],
    url: "https://hivenox.vercel.app/en",
    image: u("photo-1677442136019-21780ecad995"),
  },
  {
    slug: "yasil-energy",
    title: "Yasil Energy",
    category: "Websites & Business Platforms",
    industry: "Energy & Solar Solutions",
    summary:
      "Corporate website presenting renewable energy offerings, commercial installations, and consultation requests.",
    tags: ["Energy", "Corporate", "Lead Gen"],
    url: "https://yasil-enerygy.vercel.app/",
    image: u("photo-1509391366360-2e959784a276"),
  },
  {
    slug: "quick-clean",
    title: "Quick Clean",
    category: "Websites & Business Platforms",
    industry: "Commercial & Residential Cleaning",
    summary:
      "Service-focused local business site built for rapid quote requests and clear cleaning service breakdowns.",
    tags: ["Local Services", "Lead Gen", "Website"],
    url: "https://quick-clean-rho.vercel.app/",
    image: u("photo-1581578731548-c64695cc6952"),
  },
  {
    slug: "maintenance-services",
    title: "Maintenance Services",
    category: "Websites & Business Platforms",
    industry: "Property & Facility Maintenance",
    summary:
      "Home and commercial maintenance platform organizing repair services, inspection booking, and direct contact funnels.",
    tags: ["Maintenance", "Facility Care", "Website"],
    url: "https://pg-maintanance.vercel.app/",
    image: u("photo-1504307651254-35680f356dfd"),
  },
  {
    slug: "smartphones-reviews",
    title: "Smartphones Reviews",
    category: "Websites & Business Platforms",
    industry: "Mobile Review & Tech News Platform",
    summary:
      "GSMArena-style smartphone specifications, device comparisons, and mobile tech news editorial platform.",
    tags: ["Tech Media", "Comparisons", "Content Platform"],
    url: "https://smartphones-reviews-website.vercel.app/",
    image: u("photo-1511707171634-5f897ff02aa9"),
  },
  {
    slug: "ai-solutions-technology",
    title: "AI Solutions Technology",
    category: "Websites & Business Platforms",
    industry: "AI & Technology Consultancy",
    summary:
      "Modern technology consultancy website highlighting AI systems, software engineering, and enterprise automation.",
    tags: ["AI", "Technology", "Website"],
    url: "https://ai-solutons-tech-web.vercel.app/",
    image: u("photo-1558494949-ef010cbdcc31"),
  },
  {
    slug: "shakeels",
    title: "Shakeels",
    category: "E-Commerce Platforms",
    industry: "Clothing & Apparel E-Commerce",
    summary:
      "Fashion and apparel online storefront engineered for fast catalogue browsing, mobile shopping, and clean checkout.",
    tags: ["E-Commerce", "Apparel", "Storefront"],
    url: "https://shakeels.com",
    image: u("photo-1441986300917-64674bd600d8"),
  },
  {
    slug: "tech-edge-sports",
    title: "Tech Edge Sports",
    category: "E-Commerce Platforms",
    industry: "Custom Sportswear Manufacturing",
    summary:
      "B2B/D2C custom sportswear manufacturing showcase presenting teamwear lines, fabric specs, and bulk order enquiries.",
    tags: ["Sportswear", "Manufacturing", "B2B Export"],
    url: "https://tect-edge-sports.vercel.app/",
    image: u("photo-1517836357463-d25dfeac3438"),
  },
  {
    slug: "gaming-tech-repair-store",
    title: "Gaming & Tech Repair Store",
    category: "E-Commerce Platforms",
    industry: "Tech E-Commerce & Device Repair",
    summary:
      "Retail storefront and repair booking platform for gaming hardware, accessories, and technical diagnostics.",
    tags: ["E-Commerce", "Gaming", "Device Repair"],
    url: "https://gaming-repair-store-v4-c6gt.vercel.app/",
    image: u("photo-1593305841991-05c297ba4575"),
  },
  {
    slug: "khas-pure-food",
    title: "Khas Pure Food",
    category: "E-Commerce Platforms",
    industry: "Food E-Commerce, ERP & POS",
    summary:
      "Full-stack food e-commerce storefront paired with a custom admin panel featuring integrated ERP and POS inventory workflows.",
    tags: ["E-Commerce", "ERP & POS", "Admin Panel"],
    url: "https://khaspurefood.pk",
    image: u("photo-1596040033229-a9821ebd058d"),
  },
  {
    slug: "dentlynk",
    title: "Dentlynk",
    category: "SaaS & Custom Software",
    industry: "Dental Clinic Management SaaS",
    summary:
      "Cloud SaaS platform for dental clinics managing patient records, treatment plans, appointments, and clinic operations.",
    tags: ["SaaS", "Healthcare", "Clinic Management"],
    url: "https://dentlynk.vercel.app/",
    image: u("photo-1629909613654-28e377c37b09"),
  },
  {
    slug: "inventoven",
    title: "Inventoven",
    category: "SaaS & Custom Software",
    industry: "Wholesale Inventory Management SaaS",
    summary:
      "Inventory and stock control SaaS designed for wholesale businesses tracking SKUs, suppliers, orders, and warehouses.",
    tags: ["SaaS", "Inventory", "Wholesale ERP"],
    url: "https://inventoven.vercel.app/",
    image: u("photo-1553413077-190dd305871c"),
  },
  {
    slug: "travel-agency-crm",
    title: "Travel Agency CRM",
    category: "SaaS & Custom Software",
    industry: "Travel CRM & Operations SaaS",
    summary:
      "Dedicated SaaS CRM for travel agencies managing customer leads, visa/flight bookings, itineraries, and payments.",
    tags: ["SaaS", "CRM", "Travel Ops"],
    url: "https://travel-agency-crm-lblb.vercel.app/",
    image: u("photo-1460925895917-afdab827c52f"),
  },
  {
    slug: "money-manager",
    title: "Money Manager",
    category: "SaaS & Custom Software",
    industry: "Freelancer & Household Finance SaaS",
    summary:
      "Clean personal and freelancer finance application for tracking income, expenses, budgets, and cash flow.",
    tags: ["SaaS", "FinTech", "Finance Tracker"],
    url: "https://money-manager-byhaider.vercel.app/",
    image: u("photo-1554224155-6726b3ff858f"),
  },
];
