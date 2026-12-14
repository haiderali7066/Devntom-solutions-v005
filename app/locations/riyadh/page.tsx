import type { Metadata } from "next";
import LocationPageView, { type LocationPageContent } from "@/components/LocationPageView";
import { BRAND, SITE, locationGraph, toJsonLdScript, type FaqItem } from "@/lib/seo-schema";

const PATH = "/locations/riyadh";
const URL = `${SITE}${PATH}`;
const TITLE = "Website, Custom Software & ZATCA Solutions Company in Riyadh, Saudi Arabia";
const DESC =
  "Devntom Solutions in Riyadh engineers bilingual Arabic/English websites, ZATCA e-invoicing software, custom ERP/CRM platforms, mobile apps, AI automation and SEO for Saudi Arabia.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "website development company Riyadh",
    "website development company Saudi Arabia",
    "custom software development Riyadh",
    "custom software development Saudi Arabia",
    "ZATCA e-invoicing software Saudi Arabia",
    "SEO agency Riyadh",
    "AI automation Saudi Arabia",
    "bilingual Arabic English web development",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: URL,
    siteName: BRAND,
    title: `${TITLE} | ${BRAND}`,
    description: DESC,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Devntom Solutions Riyadh, Saudi Arabia" }],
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
    "Do you build bilingual Arabic and English websites with full RTL support?",
    "Yes. We architect websites and web applications from the ground up with clean right-to-left (Arabic) and left-to-right (English) layouts, localized metadata, hreflang structure and fast mobile performance across Saudi Arabia.",
  ],
  [
    "Can you integrate ZATCA Fatoora e-invoicing into custom ERP, POS or billing software?",
    "Yes. We build custom billing, invoicing and ERP modules that generate ZATCA-compliant TLV Base64 QR codes and integrate with your existing accounting and operations stack. You can also test our free ZATCA QR Code Generator online.",
  ],
  [
    "Which cities in Saudi Arabia do you support from Riyadh?",
    "From Riyadh we work with companies across Jeddah, Dammam, Khobar and the wider Gulf region, combining Saudi market alignment with full-stack engineering.",
  ],
  [
    "How can businesses in Saudi Arabia contact your team?",
    "Reach our Saudi line on +966 583 408034, message +92 325 6036838 on WhatsApp, email info@devntomsolutions.com, or book a consultation online.",
  ],
];

const content: LocationPageContent = {
  city: "Riyadh",
  country: "Saudi Arabia",
  regionLabel: "Bilingual digital platforms, custom ERP/ZATCA integrations, AI automation and SEO across Riyadh and KSA.",
  eyebrow: "Riyadh, Saudi Arabia",
  h1Line1: "Websites, software and AI",
  h1Accent: "built for",
  h1Bold: "Riyadh.",
  heroSummary:
    "Devntom Solutions supports growing companies across Riyadh and Saudi Arabia with bilingual Arabic/English websites, ZATCA-ready custom ERP and billing software, mobile applications, AI workflow automation and technical SEO.",
  directAnswerTitle: "Engineered for bilingual UX, ZATCA readiness and scale",
  directAnswerBody:
    "Operating from Riyadh alongside our Lahore and London teams, Devntom Solutions delivers commercial Next.js platforms, custom business systems and Arabic/English search strategy built for Saudi procurement, compliance and mobile-first buyers.",
  highlights: ["KSA direct line +966 583 408034", "Arabic RTL & English LTR architecture", "ZATCA TLV & 15% VAT tooling"],
  telephone: "+966 583 408034",
  telephoneHref: "tel:+966583408034",
  whatsappHref: "https://wa.me/923256036838",
  whatsappLabel: "+92 325 6036838",
  email: "info@devntomsolutions.com",
  timezoneLabel: "AST (UTC+3)",
  languagesLabel: "English, Arabic",
  overviewHeading: "Technology systems aligned with Saudi Arabia's digital transformation",
  overviewParagraphs: [
    "Organizations in Riyadh, Jeddah and Dammam increasingly expect digital products that feel native in both Arabic and English while integrating cleanly with local invoicing, logistics and customer communication channels like WhatsApp.",
    "Devntom Solutions designs and builds custom websites, SaaS portals and internal operations systems tailored to Saudi business requirements—from RTL typography and bilingual SEO architecture to custom ERP modules with ZATCA-compliant e-invoice QR generation and 15% VAT workflows.",
    "By unifying UI/UX design, full-stack development, AI assistants and organic search optimization under one partner, Saudi businesses avoid fragmented handovers and gain measurable speed from discovery through post-launch support.",
  ],
  focusAreas: [
    {
      title: "Bilingual Arabic & English web platforms",
      summary:
        "Corporate sites, service portals and e-commerce stores engineered for clean RTL/LTR parity, fast Saudi mobile load times and clear conversion paths.",
      points: [
        "Structured RTL & LTR component systems",
        "WhatsApp, call and instant quote routing",
        "Bilingual SEO & schema markup foundations",
      ],
    },
    {
      title: "ZATCA-ready custom ERP, CRM & portals",
      summary:
        "Bespoke invoicing, procurement, inventory and customer portals designed around your operational workflows and Saudi tax rules.",
      points: [
        "TLV & Base64 QR code invoicing pipelines",
        "15% Saudi VAT calculation and reporting views",
        "Role-based access across departments and branches",
      ],
    },
    {
      title: "AI assistants & lead-capture automation",
      summary:
        "Multilingual chat and workflow automation that qualify incoming enquiries, read structured documents and sync directly into your CRM.",
      points: [
        "Grounded Arabic & English enquiry assistants",
        "Automated appointment and consultation routing",
        "Human-in-the-loop approvals and notifications",
      ],
    },
  ],
  sectors: [
    ["Trading, Contracting & B2B", "Multi-branch quotation portals, supplier workflows, ZATCA billing integration and corporate web presence."],
    ["Healthcare & Medical Centers", "Bilingual clinic websites, online appointment booking and automated WhatsApp patient follow-up."],
    ["Real Estate & Hospitality", "Property showcases, direct booking flows and bilingual customer enquiry handling."],
    ["Retail & E-commerce", "Fast mobile storefronts, catalogue search, loyalty follow-up and VAT-accurate order summaries."],
  ],
  tools: [
    {
      name: "ZATCA QR Code Generator",
      href: "/tools/zatca-qr-code-generator",
      desc: "Generate TLV Base64 QR codes for Saudi e-invoices directly in your browser.",
    },
    {
      name: "Saudi Arabia VAT Calculator",
      href: "/tools/vat-calculator/saudi-arabia",
      desc: "Calculate 15% Saudi VAT (add or extract) for invoices, proposals and pricing.",
    },
    {
      name: "Website Cost Calculator",
      href: "/tools/website-cost-calculator",
      desc: "Plan scope and estimate cost drivers for your next corporate or e-commerce build.",
    },
  ],
  faqs: FAQS,
  otherLocations: [
    { city: "Lahore", country: "Pakistan", href: "/locations/lahore" },
    { city: "London", country: "United Kingdom", href: "/locations/london" },
  ],
  contactServiceQuery: "Website Development",
};

const ld = locationGraph({
  path: PATH,
  city: "Riyadh",
  countryName: "Saudi Arabia",
  countryCode: "SA",
  region: "Riyadh",
  telephone: "+966-583-408034",
  languages: ["English", "Arabic"],
  title: TITLE,
  description: DESC,
  faqs: FAQS,
});

export default function RiyadhLocationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdScript(ld) }} />
      <LocationPageView data={content} />
    </>
  );
}
