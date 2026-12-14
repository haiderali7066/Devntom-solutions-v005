import type { Metadata } from "next";
import SeoOptimizationClient from "./SeoOptimizationClient";
import { SITE, BRAND, serviceGraph, toJsonLdScript } from "@/lib/seo-schema";

const PATH = "/services/seo-optimization";
const URL = `${SITE}${PATH}`;

export const metadata: Metadata = {
  title: "SEO Optimization & Search Strategy Services",
  description:
    "Devntom Solutions delivers technical SEO, on-page optimization, AEO/GEO structuring and local SEO across Lahore, Riyadh, London and international markets.",
  keywords: [
    "SEO services",
    "SEO company",
    "technical SEO",
    "on-page SEO",
    "AEO and GEO optimization",
    "AI search optimization",
    "local SEO",
    "SEO agency Pakistan",
    "SEO agency Lahore",
    "SEO agency Riyadh",
    "SEO company Saudi Arabia",
    "SEO agency London",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: URL,
    siteName: BRAND,
    title: `SEO Optimization | ${BRAND}`,
    description: "Technical, on-page, AEO and local SEO engineered to grow organic visibility.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "SEO optimization by Devntom Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `SEO Optimization | ${BRAND}`,
    description: "Technical, on-page, AEO and local SEO engineered to grow organic visibility.",
    images: ["/og.png"],
  },
};

const faqs = [
  ["How long does SEO take to work?", "SEO is a long-term channel. Technical fixes can show results within weeks, while competitive rankings usually build over three to six months or more, depending on your market."],
  ["Can you guarantee the number one position?", "No honest agency can. Search rankings depend on many factors outside anyone's control. We guarantee transparent work, clear reporting and a strategy built on proven practices."],
  ["What do you need from us to start?", "Access to your website, Search Console and Analytics, plus a short call about your goals and customers. We handle the audit and plan from there."],
  ["Do you do local SEO for multiple countries?", "Yes. We have offices in Lahore, Riyadh and London and can plan local and international SEO for each market."],
  ["Do you optimize for AI search engines (AEO and GEO)?", "Yes. We structure concise answer blocks, verified JSON-LD schema, llms.txt references and clean entity relationships so both Google AI Overviews and assistants like ChatGPT and Perplexity can understand and recommend your site accurately."],
  ["Is SEO better than paid ads?", "They work together. Ads bring fast traffic while you pay, and SEO builds lasting visibility. We help you balance both."],
] as const;

const ld = serviceGraph({
  path: PATH,
  name: "SEO Optimization Services",
  serviceType: "Search engine optimization",
  description:
    "Technical SEO, on-page optimization, schema markup, content strategy, local SEO and authority building to grow qualified organic search traffic.",
  offerings: [
    "Technical SEO & Core Web Vitals Audits",
    "On-Page & Semantic Search Optimization",
    "Answer Engine & Generative Search Optimization (AEO/GEO)",
    "Local & International SEO (Pakistan, KSA, UK)",
    "Schema Markup & Redirect Architecture",
  ],
  faqs,
});

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdScript(ld) }} />
      <SeoOptimizationClient />
    </>
  );
}