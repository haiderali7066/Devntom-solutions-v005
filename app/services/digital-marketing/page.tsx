import type { Metadata } from "next";
import DigitalMarketingClient from "./DigitalMarketingClient";
import { SITE, BRAND, serviceGraph, toJsonLdScript } from "@/lib/seo-schema";

const PATH = "/services/digital-marketing";
const PAGE_URL = `${SITE}${PATH}`;

export const metadata: Metadata = {
  title: "Digital Marketing & Performance Growth Services",
  description:
    "Data-driven digital marketing, Google and social advertising, email retention and conversion rate optimization for businesses in Lahore, Riyadh, London and worldwide.",
  keywords: [
    "digital marketing agency",
    "digital marketing services Pakistan",
    "digital marketing Lahore",
    "digital marketing Saudi Arabia",
    "performance marketing agency UK",
    "PPC and paid search management",
    "conversion rate optimization",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: `Digital Marketing & Performance Growth | ${BRAND}`,
    description:
      "Paid search, social campaigns, retention marketing and landing page conversion engineering built as one measurable system.",
    url: PAGE_URL,
    siteName: BRAND,
    locale: "en_US",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Digital marketing by Devntom Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Digital Marketing & Performance Growth | ${BRAND}`,
    description:
      "Paid search, social campaigns, retention marketing and conversion optimization.",
    images: ["/og.png"],
  },
};

const faqs = [
  ["Which channels do you work with?", "SEO, Google and Meta ads, LinkedIn, social media, email and content. We recommend the mix that fits your goals and budget rather than selling everything."],
  ["How soon will I see results?", "Paid ads can bring traffic within days, though they improve as we test. SEO and content usually take a few months to build. We agree realistic milestones at the start."],
  ["Do you guarantee rankings or sales?", "No honest agency can. Rankings depend on search engines and competition. We guarantee clear tracking, steady improvement and plain reporting."],
  ["Is the ad budget included in your fee?", "No. Ad spend goes directly to Google, Meta and the other platforms from your own accounts, so you always see where it goes."],
  ["What will I receive each month?", "A short report covering traffic, leads, cost per lead and conversions, plus what we changed and what we plan to do next."],
  ["Can you work with my existing website?", "Yes. We start with an audit and fix tracking and speed issues first. If the site holds results back, we can improve or rebuild it."],
  ["Do you work with local and B2B businesses?", "Yes. Local listings and map results for service businesses, and LinkedIn, content and email for B2B."],
  ["How does pricing work?", "It depends on scope and channels. After a short discovery call we send a clear proposal with deliverables and a monthly fee."],
] as const;

const jsonLd = serviceGraph({
  path: PATH,
  name: "Digital Marketing Services",
  serviceType: "Digital marketing and performance advertising",
  description:
    "Paid search, paid social, content distribution, email retention and conversion rate optimization engineered by Devntom Solutions.",
  offerings: [
    "Google Ads & Search Campaigns",
    "Paid Social Advertising",
    "Conversion Rate Optimization & Landing Pages",
    "Email Retention & Lifecycle Campaigns",
    "Analytics & Attribution Reporting",
  ],
  areaServed: ["Pakistan", "Saudi Arabia", "United Kingdom", "United Arab Emirates"],
  faqs,
});

export default function DigitalMarketingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLdScript(jsonLd) }}
      />
      <DigitalMarketingClient faqs={faqs} />
    </>
  );
}
