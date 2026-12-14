import type { Metadata } from "next";
import IndustriesClient from "./IndustriesClient";
import {
  SITE,
  BRAND,
  SPEAKABLE_SPEC,
  breadcrumbList,
  faqPageNode,
  toJsonLdScript,
} from "@/lib/seo-schema";

const URL = `${SITE}/industries`;
const TITLE = "Industries We Serve";
const DESC =
  "Websites, custom software, digital marketing, SEO and AI automation tailored for 12 sectors: healthcare, retail, logistics, hospitality, education, fintech, real estate, B2B services, manufacturing, solar energy, agribusiness and tech/AI.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "industry software solutions",
    "healthcare clinic booking SaaS development",
    "retail ecommerce ERP POS integration",
    "logistics dispatch and tracking software",
    "custom sportswear manufacturing B2B website",
    "solar energy and agribusiness web development",
  ],
  alternates: { canonical: "/industries" },
  openGraph: {
    title: `${TITLE} | ${BRAND}`,
    description: DESC,
    url: URL,
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Industries served by Devntom Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | ${BRAND}`,
    description: DESC,
    images: ["/og.png"],
  },
};

const industryFaqs = [
  [
    "How do you handle regional compliance rules across healthcare, retail, or finance?",
    "Compliance requirements are scoped up front. Depending on your market, we design around UK GDPR/PECR consent rules, Saudi ZATCA Phase 1/2 e-invoicing and 15% VAT flows, role-based access control, and encrypted data transport.",
  ],
  [
    "Can custom websites and booking portals connect to our existing ERP or POS?",
    "Yes. Rather than forcing your staff to re-enter orders manually, we integrate REST/GraphQL APIs or build unified admin panels like we shipped for Khas Pure Food and Dentlynk.",
  ],
  [
    "Do you build bilingual Arabic RTL and English websites for Gulf industries?",
    "Yes. Retail, hospitality, healthcare, and corporate sites for Saudi Arabia and the GCC can ship with native Arabic RTL + English LTR routing, localized SEO metadata, and SAR checkout.",
  ],
  [
    "What if our sector is specialized like livestock, solar energy, or custom exports?",
    "We have dedicated experience across niche sectors—including Al Barbari Goat Farming, Yasil Energy, and Tech Edge Sports. Explore each dedicated industry page to see relevant builds and workflows.",
  ],
  [
    "Can we start with an industry website first and add custom software later?",
    "Yes. We architect clean front-end platforms so you can add CRM modules, WhatsApp chatbots, or analytics dashboards in subsequent phases without rewriting from scratch.",
  ],
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${URL}#webpage`,
      name: `${TITLE} | ${BRAND}`,
      url: URL,
      description: DESC,
      isPartOf: { "@id": `${SITE}/#website` },
      about: { "@id": `${SITE}/#organization` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      speakable: SPEAKABLE_SPEC,
    },
    breadcrumbList(
      [
        ["Home", SITE],
        ["Industries", URL],
      ],
      `${URL}#breadcrumb`
    ),
    faqPageNode(industryFaqs, `${URL}#faq`),
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdScript(jsonLd) }} />
      <IndustriesClient faqs={industryFaqs} />
    </>
  );
}
