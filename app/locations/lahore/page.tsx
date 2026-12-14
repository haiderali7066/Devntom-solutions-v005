import type { Metadata } from "next";
import LocationPageView, { type LocationPageContent } from "@/components/LocationPageView";
import { BRAND, SITE, locationGraph, toJsonLdScript, type FaqItem } from "@/lib/seo-schema";

const PATH = "/locations/lahore";
const URL = `${SITE}${PATH}`;
const TITLE = "Website, Custom Software & SEO Company in Lahore, Pakistan";
const DESC =
  "Devntom Solutions in Lahore delivers Next.js website development, custom SaaS, CRM & ERP software, mobile apps, AI automation and technical SEO across Pakistan and worldwide.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "website development company Lahore",
    "website development company Pakistan",
    "custom software development Lahore",
    "custom software development Pakistan",
    "SEO company Lahore",
    "SEO agency Pakistan",
    "mobile app development Lahore",
    "AI automation Pakistan",
    "Next.js development company Pakistan",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: URL,
    siteName: BRAND,
    title: `${TITLE} | ${BRAND}`,
    description: DESC,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Devntom Solutions Lahore, Pakistan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | ${BRAND}`,
    description: DESC,
    images: ["/og.png"],
  },
};

const FAQS: readonly FaqItem[] = [
  [
    "What software and digital services does Devntom Solutions offer from Lahore?",
    "From our Lahore delivery hub, we engineer Next.js websites and e-commerce stores, custom SaaS, CRM and ERP platforms, native and cross-platform mobile apps, AI workflow automation and chatbots, UI/UX design, digital marketing and technical SEO.",
  ],
  [
    "Do you serve businesses in Karachi, Islamabad and outside Pakistan from Lahore?",
    "Yes. Our Lahore engineering and SEO team partners with companies across Lahore, Karachi, Islamabad and Faisalabad as well as export-focused clients alongside our Riyadh and London offices.",
  ],
  [
    "How do I contact the Lahore team directly for a quote?",
    "You can call or message +92 325 6036838 on WhatsApp, write to info@devntomsolutions.com, or submit a brief through our contact form for a scoped proposal within one business day.",
  ],
  [
    "Do clients own the source code, domains and analytics accounts?",
    "Yes. Every website, software codebase, repository, domain and Google Ads or Analytics account built with Devntom Solutions belongs 100% to your company.",
  ],
];

const content: LocationPageContent = {
  city: "Lahore",
  country: "Pakistan",
  regionLabel: "Engineering, product design and growth hub serving Lahore, Karachi, Islamabad and international delivery.",
  eyebrow: "Lahore, Pakistan",
  h1Line1: "Website, software and SEO",
  h1Accent: "engineered in",
  h1Bold: "Lahore.",
  heroSummary:
    "Devntom Solutions partners with ambitious companies across Lahore and Pakistan to replace slow template websites and manual spreadsheets with fast Next.js platforms, custom CRM/ERP software, AI automation and measurable search growth.",
  directAnswerTitle: "Full-stack systems, not disconnected freelancers",
  directAnswerBody:
    "As a technology partner headquartered in Lahore with offices in Riyadh and London, we combine software engineering, UI/UX design, AI workflow automation and technical SEO under one roof so your website, internal systems and lead pipeline share one architecture.",
  highlights: ["Call & WhatsApp +92 325 6036838", "Next.js, CRM, ERP & AI engineering", "Full code & data ownership"],
  telephone: "+92 325 6036838",
  telephoneHref: "tel:+923256036838",
  whatsappHref: "https://wa.me/923256036838",
  whatsappLabel: "+92 325 6036838",
  email: "info@devntomsolutions.com",
  timezoneLabel: "PKT (UTC+5)",
  languagesLabel: "English, Urdu",
  overviewHeading: "Built for Pakistani enterprises and export-ready digital teams",
  overviewParagraphs: [
    "Businesses in Lahore and across Pakistan frequently outgrow rigid template websites and manual spreadsheet workflows long before their competitors do. Yet hiring one vendor for web design, another for custom software and a third for SEO leaves critical gaps in speed, tracking and lead conversion.",
    "Our Lahore engineering team builds every layer as a connected system. Whether you need a high-converting corporate platform on Next.js, a custom inventory and invoicing portal integrated with local payment gateways, a Flutter mobile application or an automated WhatsApp and CRM pipeline, we scope and deliver everything in predictable sprints.",
    "Because our Lahore engineers collaborate daily with our Riyadh and London offices, local Pakistani brands also gain access to international Core Web Vitals, accessibility and technical SEO standards built directly into production code rather than patched on afterward.",
  ],
  focusAreas: [
    {
      title: "High-speed Next.js websites & e-commerce",
      summary:
        "Mobile-first websites, product catalogues and conversion funnels designed to load cleanly on Pakistani and global mobile networks while ranking for commercial search intent.",
      points: [
        "Server-rendered React & Next.js architecture",
        "Local & international payment gateway integration",
        "Structured data & Core Web Vitals optimization",
      ],
    },
    {
      title: "Custom SaaS, CRM, ERP & business portals",
      summary:
        "Tailored business applications that unify customer leads, approvals, dispatch, billing and staff permissions without per-seat SaaS lock-in.",
      points: [
        "Multi-branch inventory, order & invoice workflows",
        "Role-based access control & audit trails",
        "REST/GraphQL integrations with accounting & messaging tools",
      ],
    },
    {
      title: "AI workflow automation & SEO growth",
      summary:
        "Practical automation pipelines paired with technical, on-page and local SEO so qualified customers find you and receive instant follow-up.",
      points: [
        "Grounded customer support & WhatsApp triage assistants",
        "Lahore, Karachi & nationwide local SEO architecture",
        "Transparent reporting tied to qualified enquiries",
      ],
    },
  ],
  sectors: [
    ["Retail & E-commerce", "Fast storefronts, cash-on-delivery and online checkout flows, and stock sync across branches."],
    ["Healthcare & Clinics", "Appointment scheduling, doctor directories, patient enquiry forms and WhatsApp reminders."],
    ["Logistics & Distribution", "Dispatch tracking, fleet visibility, dealer portals and automated billing summaries."],
    ["Real Estate & Agencies", "Filtered property showcases, instant lead routing and CRM integration for sales teams."],
  ],
  tools: [
    {
      name: "Website Cost Calculator",
      href: "/tools/website-cost-calculator",
      desc: "Estimate scope and budget drivers before booking your Lahore discovery call.",
    },
    {
      name: "Redirect Map Generator",
      href: "/tools/redirect-map-generator",
      desc: "Plan safe 301 redirect rules when migrating an existing business website.",
    },
    {
      name: "Pakistan Sales Tax / VAT Calculator",
      href: "/tools/vat-calculator/pakistan",
      desc: "Quickly add or extract standard 18% GST/sales tax for invoices and quotes.",
    },
  ],
  faqs: FAQS,
  otherLocations: [
    { city: "Riyadh", country: "Saudi Arabia", href: "/locations/riyadh" },
    { city: "London", country: "United Kingdom", href: "/locations/london" },
  ],
  contactServiceQuery: "Custom Software",
};

const ld = locationGraph({
  path: PATH,
  city: "Lahore",
  countryName: "Pakistan",
  countryCode: "PK",
  region: "Punjab",
  telephone: "+92-325-6036838",
  languages: ["English", "Urdu"],
  title: TITLE,
  description: DESC,
  faqs: FAQS,
});

export default function LahoreLocationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdScript(ld) }} />
      <LocationPageView data={content} />
    </>
  );
}
