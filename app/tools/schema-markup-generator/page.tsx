import type { Metadata } from "next";
import Link from "next/link";
import SchemaGeneratorClient from "./SchemaGeneratorClient";
import ConversionFunnel from "@/components/ConversionFunnel";
import { SPEAKABLE_SPEC, faqPageNode, toJsonLdScript } from "@/lib/seo-schema";

const URL = "https://www.devntomsolutions.com/tools/schema-markup-generator";

export const metadata: Metadata = {
  title: "JSON-LD Schema Markup Generator – Free Structured Data Builder",
  description:
    "Create valid JSON-LD Schema.org markup for FAQPage, LocalBusiness/Organization, Service, Article, and BreadcrumbList. Copy ready-to-paste <script> tags for Next.js or HTML.",
  keywords: [
    "JSON-LD schema generator",
    "structured data generator",
    "FAQPage schema builder",
    "LocalBusiness schema markup",
    "AEO GEO schema generator",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "JSON-LD Schema Markup Generator | Devntom Solutions",
    description:
      "Generate Schema.org JSON-LD for FAQs, LocalBusiness, Services, Articles, and Breadcrumbs cleanly in your browser.",
    url: URL,
    siteName: "Devntom Solutions",
    type: "website",
    images: [{ url: "/og-tools.png", width: 1200, height: 630, alt: "JSON-LD Schema Markup Generator" }],
  },
  twitter: {
    card: "summary_large_image",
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
    name: "JSON-LD Schema Markup Generator – Free Structured Data Builder",
    description: "Generate Schema.org JSON-LD scripts for Organization, FAQPage, Service, Article, and BreadcrumbList.",
    speakable: SPEAKABLE_SPEC,
    isPartOf: { "@id": "https://www.devntomsolutions.com/#website" },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "JSON-LD Schema Markup Generator",
    url: URL,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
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
