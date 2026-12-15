import type { Metadata } from "next";
import WebsiteCostCalculatorClient from "./WebsiteCostCalculator";
import { SITE, BRAND, SPEAKABLE_SPEC, breadcrumbList, faqPageNode, toJsonLdScript } from "@/lib/seo-schema";

const PATH = "/tools/website-cost-calculator";
const URL = `${SITE}${PATH}`;

export const metadata: Metadata = {
  title: "Website Cost Calculator (PKR, SAR, GBP)",
  description:
    "Choose your website type, page count, and features for an instant budget range in PKR, SAR, or GBP across Pakistan, Saudi Arabia, and the UK.",
  keywords: [
    "website cost calculator",
    "website cost in Pakistan",
    "website development cost Pakistan",
    "website cost Saudi Arabia",
    "website cost UK",
    "how much does a website cost",
    "ecommerce website cost",
    "web design cost calculator",
  ],
  alternates: { canonical: PATH },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: URL,
    siteName: BRAND,
    title: `Website Cost Calculator for Pakistan, Saudi Arabia and the UK | ${BRAND}`,
    description: "Get an indicative website price range in PKR, SAR or GBP in seconds. Free, no sign-up.",
    images: [{ url: "/og-tools.png", width: 1200, height: 630, alt: "Website cost calculator by Devntom Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@DevntomS18433",
    title: `Website Cost Calculator | ${BRAND}`,
    description: "Indicative website prices in PKR, SAR and GBP.",
    images: ["/og-tools.png"],
  },
};

const faqs = [
  [
    "How much does a website cost?",
    "It depends on the type of site, the number of pages, the features you need and the design level. Use the calculator above for an indicative range in your currency, then request a fixed quote.",
  ],
  [
    "Why do prices differ between Pakistan, Saudi Arabia and the UK?",
    "Market rates, salaries and client expectations differ by country. The calculator adjusts a common scope for each market and shows the result in the local currency.",
  ],
  [
    "Is this a final quote?",
    "No. It is an indicative estimate. After a short discovery call we send a fixed scope, timeline and price so there are no surprises.",
  ],
  [
    "Can I save the estimate as a PDF?",
    "Yes. Press Print or save as PDF, then choose Save as PDF as the destination in your browser's print window. Add your name first to personalise it.",
  ],
  [
    "Does the price include hosting and a domain?",
    "Not by default. Domains and hosting are usually small yearly costs, and we can set them up for you. Ongoing care plans cover updates, backups and monitoring.",
  ],
  [
    "Can I lower the cost?",
    "Yes. Start with the essential pages and features, choose a template-based design, and add more later. A phased plan spreads cost without losing quality.",
  ],
] as const;

const ld = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${URL}#tool`,
      name: "Website Cost Calculator",
      url: URL,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      featureList: [
        "Interactive scope pricing for Landing Pages, Business Sites, E-commerce, and Web Apps",
        "Instant currency presets in PKR, SAR, and GBP",
        "Printable PDF estimate summary and direct brief export",
      ],
      description:
        "Estimate website development costs in Pakistan, Saudi Arabia and the United Kingdom, in PKR, SAR or GBP.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@id": `${SITE}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: `Website Cost Calculator (PKR, SAR, GBP) | ${BRAND}`,
      description:
        "Free interactive website cost calculator returning PKR, SAR and GBP budget ranges for Pakistan, Saudi Arabia and the UK.",
      speakable: SPEAKABLE_SPEC,
      isPartOf: { "@id": `${SITE}/#website` },
      inLanguage: "en",
    },
    breadcrumbList([
      ["Home", SITE],
      ["Tools", `${SITE}/tools`],
      ["Website Cost Calculator", URL],
    ], `${URL}#breadcrumb`),
    faqPageNode(faqs, `${URL}#faq`),
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdScript(ld) }} />
      <WebsiteCostCalculatorClient />
    </>
  );
}