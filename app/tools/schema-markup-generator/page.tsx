import type { Metadata } from "next";
import Link from "next/link";
import SchemaGeneratorClient from "./SchemaGeneratorClient";
import ConversionFunnel from "@/components/ConversionFunnel";
import RelatedToolsAndGuides from "../RelatedToolsAndGuides";
import { SPEAKABLE_SPEC, faqPageNode, toJsonLdScript } from "@/lib/seo-schema";

const URL = "https://www.devntomsolutions.com/tools/schema-markup-generator";

export const metadata: Metadata = {
  title: "JSON-LD Schema Markup Generator",
  description:
    "Generate valid Schema.org JSON-LD for FAQPage, LocalBusiness, Service, Article, and BreadcrumbList. Copy ready-to-paste Next.js or HTML script tags.",
  keywords: [
    "JSON-LD schema generator",
    "structured data generator",
    "FAQPage schema builder",
    "LocalBusiness schema markup",
    "AEO GEO schema generator",
  ],
  alternates: { canonical: URL },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    title: "JSON-LD Schema Markup Generator | Devntom Solutions",
    description:
      "Generate Schema.org JSON-LD for FAQs, LocalBusiness, Services, Articles, and Breadcrumbs cleanly in your browser.",
    url: URL,
    siteName: "Devntom Solutions",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-tools.png", width: 1200, height: 630, alt: "JSON-LD Schema Markup Generator" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@DevntomS18433",
    title: "JSON-LD Schema Markup Generator | Devntom Solutions",
    description: "Free Schema.org JSON-LD builder for Google Search and AI answer engines.",
    images: ["/og-tools.png"],
  },
};

const faqs = [
  {
    q: "Why does JSON-LD structured data help both SEO and AI search (GEO/AEO)?",
    a: "JSON-LD gives search engines and AI crawlers explicit machine-readable entities—identifying who your business is, which services you provide, what questions your page answers, and where you operate—without relying purely on HTML guesswork.",
  },
  {
    q: "Where should I place the generated <script type='application/ld+json'> tag?",
    a: "In HTML pages it works cleanly inside <head> or near the top of <body>. In Next.js App Router server components, render <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /> directly in page.tsx.",
  },
  {
    q: "Which schema types does this tool generate?",
    a: "You can build FAQPage, Organization / LocalBusiness, Service, Article, and BreadcrumbList JSON-LD blocks—covering the highest-impact structured data patterns for service companies, SaaS products, and editorial blogs.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${URL}#webpage`,
    url: URL,
    name: "JSON-LD Schema Markup Generator | Devntom Solutions",
    description: "Generate Schema.org JSON-LD scripts for Organization, FAQPage, Service, Article, and BreadcrumbList.",
    speakable: SPEAKABLE_SPEC,
    isPartOf: { "@id": "https://www.devntomsolutions.com/#website" },
    inLanguage: "en",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "JSON-LD Schema Markup Generator",
    url: URL,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    inLanguage: "en",
    featureList: [
      "Builds FAQPage, LocalBusiness, Service, Article, and BreadcrumbList JSON-LD blocks",
      "Copies ready-to-use <script type='application/ld+json'> tags or raw JSON",
      "Supports Next.js App Router, HTML, and WordPress sites",
    ],
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@id": "https://www.devntomsolutions.com/#organization" },
  },
  faqPageNode(faqs.map((f) => [f.q, f.a] as const), `${URL}#faq`),
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.devntomsolutions.com" },
      { "@type": "ListItem", position: 2, name: "Tools", item: "https://www.devntomsolutions.com/tools" },
      { "@type": "ListItem", position: 3, name: "JSON-LD Schema Generator", item: URL },
    ],
  },
];

export default function Page() {
  return (
    <main id="main" className="bg-white text-slate-900">
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdScript(d) }} />
      ))}

      <section className="bg-[#05070F] px-5 pb-20 pt-32 text-white">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-400">
            <Link href="/" className="hover:text-sky-400">Home</Link> /{" "}
            <Link href="/tools" className="hover:text-sky-400">Tools</Link> /{" "}
            <span className="text-slate-200">JSON-LD Schema Generator</span>
          </nav>
          <h1 className="max-w-3xl text-4xl font-black tracking-[-0.03em] sm:text-6xl">
            JSON-LD <span className="text-sky-400">Schema Markup</span> Generator
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300">
            Build clean Schema.org structured data for FAQs, LocalBusiness, Services, Articles, and Breadcrumbs. Copy the ready-to-deploy script tag or download raw JSON directly from your browser.
          </p>
          <div className="mt-10">
            <SchemaGeneratorClient />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16">
        <div data-aeo-summary="true" className="mb-10 rounded-2xl border border-blue-200 bg-slate-50 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">Quick overview</p>
          <p className="mt-2 text-base leading-relaxed text-slate-700">
            The JSON-LD Schema Markup Generator builds valid Schema.org structured data for <code className="rounded bg-slate-200 px-1.5 py-0.5 text-sm">FAQPage</code>, <code className="rounded bg-slate-200 px-1.5 py-0.5 text-sm">LocalBusiness</code>, <code className="rounded bg-slate-200 px-1.5 py-0.5 text-sm">Service</code>, <code className="rounded bg-slate-200 px-1.5 py-0.5 text-sm">Article</code>, and <code className="rounded bg-slate-200 px-1.5 py-0.5 text-sm">BreadcrumbList</code> directly in your browser—ready to paste into Next.js or HTML.
          </p>
        </div>

        <h2 className="text-3xl font-black tracking-tight">Schema implementation best practices</h2>
        <ul className="mt-6 space-y-4">
          {[
            "Match every claim in JSON-LD (FAQ questions, prices, office locations) with visible text users can read on the same page.",
            "Keep one canonical @id per entity so your Organization, WebSite, and Service nodes connect cleanly across pages.",
            "Validate newly deployed URLs in Google's Rich Results Test and Schema Markup Validator after shipping.",
          ].map((tip, idx) => (
            <li key={tip} className="flex gap-4 rounded-2xl border border-slate-200 p-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-black text-white">
                {idx + 1}
              </span>
              <span className="text-slate-700">{tip}</span>
            </li>
          ))}
        </ul>

        <h2 className="mt-14 text-2xl font-black tracking-tight">Which Schema.org type belongs on each page?</h2>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="px-4 py-3">Page Type</th>
                <th className="px-4 py-3">Recommended JSON-LD</th>
                <th className="px-4 py-3">SEO &amp; AI Value</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Home & Contact", "Organization / LocalBusiness", "Verifies brand entity, phone, cities, and social profiles"],
                ["Service Landing Pages", "Service + FAQPage", "Links offerings to provider and clarifies common buying questions"],
                ["Blog Guides", "BlogPosting / Article", "Signals headline, author, publish date, and updated date"],
                ["All Sub-Pages", "BreadcrumbList", "Displays clean site hierarchy in Google Search results"],
              ].map(([pt, rec, val]) => (
                <tr key={pt} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-semibold text-slate-900">{pt}</td>
                  <td className="px-4 py-3 font-mono text-xs text-blue-700">{rec}</td>
                  <td className="px-4 py-3 text-slate-600">{val}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-black tracking-tight">Structured data FAQs</h2>
          <div className="mt-6 space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-5">
                <summary className="cursor-pointer list-none font-bold text-slate-900">{f.q}</summary>
                <p className="mt-3 leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <RelatedToolsAndGuides
        tools={[
          { href: "/tools/seo-meta-serp-preview", title: "SEO Meta & SERP Preview", description: "Pair clean JSON-LD markup with pixel-checked titles and meta descriptions." },
          { href: "/tools/redirect-map-generator", title: "Redirect Map Generator", description: "Keep URL signals intact during site rebuilds with clean 301 redirect rules." },
        ]}
        guides={[
          { href: "/blog/json-ld-schema-markup-for-google-and-ai-search", title: "JSON-LD schema markup in plain English", description: "Which five Schema.org types actually matter for search and AI citations." },
          { href: "/blog/local-seo-for-service-businesses", title: "Local SEO for service businesses", description: "How LocalBusiness schema, office pages, and reviews reinforce local rankings." },
        ]}
      />

      <ConversionFunnel
        eyebrow="SEO & AI search readiness"
        headingPrefix="Need full schema"
        headingAccent="across your"
        headingBold="website?"
        description="We engineer dynamic JSON-LD graphs, clean semantic HTML, and technical SEO foundations across Next.js, Shopify, and custom platforms."
        secondaryHref="/services/seo-optimization"
        secondaryLabel="Technical SEO"
      />
    </main>
  );
}
