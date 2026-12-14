import type { Metadata } from "next";
import LocationPageView, { type LocationPageContent } from "@/components/LocationPageView";
import { BRAND, SITE, locationGraph, toJsonLdScript, type FaqItem } from "@/lib/seo-schema";

const PATH = "/locations/london";
const URL = `${SITE}${PATH}`;
const TITLE = "Web Development, Custom Software & AI Agency in London, UK";
const DESC =
  "Devntom Solutions in London delivers Next.js web development, custom SaaS & CRM engineering, AI automation workflows, UI/UX design and technical SEO for UK businesses.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "web development agency London",
    "website development company London",
    "custom software development UK",
    "custom software development company London",
    "AI automation agency London",
    "SEO agency London",
    "UI UX design agency London",
    "Next.js agency UK",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: URL,
    siteName: BRAND,
    title: `${TITLE} | ${BRAND}`,
    description: DESC,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Devntom Solutions London, United Kingdom" }],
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
    "How does Devntom Solutions work with startups and SMEs in London and the UK?",
    "Our London team leads UK-timezone discovery, product scoping and ongoing communication while tapping into our dedicated engineering capacity in Lahore and Riyadh—giving UK businesses senior architecture without bloated agency overhead.",
  ],
  [
    "Do you build WCAG-accessible websites and GDPR-considerate workflows?",
    "Yes. We build semantic, keyboard-navigable interfaces with proper contrast and server-side validation, and design lead forms, cookie controls and internal portals with data-minimization and UK GDPR awareness.",
  ],
  [
    "Can you migrate an outdated WordPress or legacy site to Next.js without losing SEO rankings?",
    "Yes. Every migration includes URL inventory auditing, 301 redirect mapping (you can preview our Redirect Map Generator tool), canonical alignment, structured data verification and Core Web Vitals optimization.",
  ],
  [
    "How can UK clients reach your London team?",
    "Email info@devntomsolutions.com, call +44 7475 352330, message +92 325 6036838 on WhatsApp, or send your project brief via our contact form.",
  ],
];

const content: LocationPageContent = {
  city: "London",
  country: "United Kingdom",
  regionLabel: "UK-aligned digital strategy, custom SaaS & web engineering, AI automation and technical SEO across London and the UK.",
  eyebrow: "London, United Kingdom",
  h1Line1: "Web, software and AI",
  h1Accent: "for",
  h1Bold: "London.",
  heroSummary:
    "Devntom Solutions helps startups, scale-ups and established businesses in London and across the United Kingdom ship faster Next.js websites, custom SaaS and CRM systems, grounded AI workflows and sustainable organic search growth.",
  directAnswerTitle: "UK product alignment backed by full-stack delivery",
  directAnswerBody:
    "From London, Devntom Solutions combines product discovery, UI/UX systems, custom software engineering, AI automation and technical SEO—giving UK companies one accountable partner from architecture to launch and ongoing support.",
  highlights: ["UK phone +44 7475 352330", "WCAG-first UI/UX & Next.js speed", "Transparent fixed-scope proposals"],
  telephone: "+44 7475 352330",
  telephoneHref: "tel:+447475352330",
  whatsappHref: "https://wa.me/923256036838",
  whatsappLabel: "+92 325 6036838",
  email: "info@devntomsolutions.com",
  timezoneLabel: "GMT / BST",
  languagesLabel: "English",
  overviewHeading: "Senior digital engineering without bloated agency retainers",
  overviewParagraphs: [
    "UK businesses face a familiar trade-off: pay steep London agency retainers for slow delivery cycles, or manage disconnected contractors across design, backend software and SEO.",
    "Devntom Solutions bridges that gap. With presence in London alongside engineering hubs in Lahore and Riyadh, we run discovery, UX architecture and stakeholder reviews in UK hours while executing complex Next.js, custom SaaS, API integration and AI workflow projects efficiently.",
    "Every build prioritizes clean TypeScript engineering, Core Web Vitals, structured data for search and AI answer engines, and full client ownership of source code, repositories and analytics accounts.",
  ],
  focusAreas: [
    {
      title: "Commercial Next.js sites & zero-drop migrations",
      summary:
        "Fast, accessible marketing websites and web applications built to improve conversion rates and protect organic traffic during platform upgrades.",
      points: [
        "Core Web Vitals & mobile-first performance tuning",
        "Complete 301 redirect mapping & canonical hygiene",
        "Schema.org structured data & AEO readiness",
      ],
    },
    {
      title: "Custom SaaS platforms, client portals & APIs",
      summary:
        "Multi-tenant SaaS products, customer portals and internal CRM/operations software engineered for maintainability and clear ownership.",
      points: [
        "Role-based access, Stripe billing & CRM sync",
        "Legacy spreadsheet & system modernization",
        "Clean documentation & long-term support options",
      ],
    },
    {
      title: "Grounded AI workflows & UK search visibility",
      summary:
        "Automated document triage, knowledge-base assistants and technical SEO strategies focused on qualified UK commercial enquiries.",
      points: [
        "Document extraction & human-reviewed routing",
        "Service & regional landing-page architecture",
        "Plain-English reporting tied to real pipeline",
      ],
    },
  ],
  sectors: [
    ["Professional Services & Consulting", "Credible authority websites, consultation booking, client portals and technical thought-leadership SEO."],
    ["Fintech & Financial Operations", "Clean customer dashboards, automated document checking and trust-first interface design."],
    ["Healthcare & Private Practices", "Accessible clinic websites, patient appointment scheduling and enquiry triage workflows."],
    ["E-commerce & Multi-Channel Retail", "High-speed product catalogues, checkout optimization and retention email/search growth."],
  ],
  tools: [
    {
      name: "United Kingdom VAT Calculator",
      href: "/tools/vat-calculator/united-kingdom",
      desc: "Add or remove 20% UK standard VAT (and reduced rates) in one step.",
    },
    {
      name: "Redirect Map Generator",
      href: "/tools/redirect-map-generator",
      desc: "Generate clean Next.js, Nginx and Apache 301 rules before a UK site relaunch.",
    },
    {
      name: "Website Cost Calculator",
      href: "/tools/website-cost-calculator",
      desc: "Model scope and feature cost drivers ahead of your project consultation.",
    },
  ],
  faqs: FAQS,
  otherLocations: [
    { city: "Lahore", country: "Pakistan", href: "/locations/lahore" },
    { city: "Riyadh", country: "Saudi Arabia", href: "/locations/riyadh" },
  ],
  contactServiceQuery: "Website Development",
};

const ld = locationGraph({
  path: PATH,
  city: "London",
  countryName: "United Kingdom",
  countryCode: "GB",
  region: "Greater London",
  telephone: "+44-7475-352330",
  languages: ["English"],
  title: TITLE,
  description: DESC,
  faqs: FAQS,
});

export default function LondonLocationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdScript(ld) }} />
      <LocationPageView data={content} />
    </>
  );
}
