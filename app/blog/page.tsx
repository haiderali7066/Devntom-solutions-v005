import type { Metadata } from "next";
import BlogClient from "./BlogClient";
import { getAllPosts, toMeta } from "./posts";
import {
  SITE,
  BRAND,
  SPEAKABLE_SPEC,
  breadcrumbList,
  faqPageNode,
  toJsonLdScript,
} from "@/lib/seo-schema";

const URL = `${SITE}/blog`;
const TITLE = "Insights & Engineering Blog";
const DESC =
  "Practical guides on custom software, websites, technical SEO, AI automation and digital growth from Devntom Solutions teams in Lahore, Riyadh and London.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "Devntom Solutions blog",
    "website development cost guide",
    "Next.js vs WordPress architecture guide",
    "Core Web Vitals and SEO migration playbook",
    "ZATCA QR code TLV e-invoicing guide",
    "business AI automation practical guides",
  ],
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `${TITLE} | ${BRAND}`,
    description: DESC,
    url: URL,
    type: "website",
    images: [{ url: "/og-blog.png", width: 1200, height: 630, alt: "Devntom Solutions engineering and SEO blog" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | ${BRAND}`,
    description: DESC,
    images: ["/og-blog.png"],
  },
};

const blogFaqs = [
  [
    "Who writes the technical and SEO guides on the Devntom blog?",
    "Every article is written by the engineers, SEO strategists, and product designers actively building Next.js websites, custom SaaS/ERP platforms, and search systems at Devntom Solutions.",
  ],
  [
    "Are the budget and architecture comparisons specific to Pakistan, Saudi Arabia, and the UK?",
    "Yes. Pricing breakdowns, e-commerce compliance notes (such as ZATCA Fatoora TLV codes in Saudi Arabia and UK GDPR cookie consent), and stack trade-offs reflect real projects across Lahore, Riyadh, London, and international remote clients.",
  ],
  [
    "Do the articles include free interactive tools or templates?",
    "Yes. Several guides link straight into our browser-based tools—including the Website Cost Calculator (PKR/SAR/GBP), ZATCA QR Code Generator, Redirect Map Generator, and VAT Calculators—with zero signup.",
  ],
  [
    "Can we request a technical audit or architecture review based on a guide?",
    "Yes. Reach out through /contact or WhatsApp (+92 325 6036838) with your current site or brief and we will review it directly.",
  ],
] as const;

export default async function Page() {
  const posts = (await getAllPosts()).map(toMeta);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${URL}#blog`,
        name: `${BRAND} Blog`,
        url: URL,
        description: DESC,
        isPartOf: { "@id": `${SITE}/#website` },
        publisher: { "@id": `${SITE}/#organization` },
        speakable: SPEAKABLE_SPEC,
        blogPost: posts.map((p) => ({
          "@type": "BlogPosting",
          headline: p.title,
          url: `${SITE}/blog/${p.slug}`,
          datePublished: p.date,
        })),
      },
      breadcrumbList(
        [
          ["Home", SITE],
          ["Blog", URL],
        ],
        `${URL}#breadcrumb`
      ),
      faqPageNode(blogFaqs, `${URL}#faq`),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLdScript(jsonLd) }}
      />
      <BlogClient posts={posts} faqs={blogFaqs} />
    </>
  );
}
