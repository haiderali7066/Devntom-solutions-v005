import type { Metadata } from "next";
import Link from "next/link";
import SerpPreviewClient from "./SerpPreviewClient";
import ConversionFunnel from "@/components/ConversionFunnel";
import { SPEAKABLE_SPEC, faqPageNode, toJsonLdScript } from "@/lib/seo-schema";

const URL = "https://www.devntomsolutions.com/tools/seo-meta-serp-preview";

export const metadata: Metadata = {
  title: "SEO Meta Tag & Google SERP Preview Tool",
  description:
    "Free Google SERP snippet simulator and meta tag generator. Test desktop and mobile title pixel width, meta descriptions, and copy Next.js Metadata or HTML meta tags.",
  keywords: [
    "SERP preview tool",
    "Google snippet simulator",
    "meta title pixel width checker",
    "Next.js metadata generator",
    "SEO meta tag generator",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "SEO Meta Tag & Google SERP Preview Tool | Devntom Solutions",
    description:
      "Preview Google desktop and mobile search snippets, measure pixel width, and export Next.js Metadata or HTML meta tags.",
    url: URL,
    siteName: "Devntom Solutions",
    type: "website",
    images: [{ url: "/og-tools.png", width: 1200, height: 630, alt: "SEO Meta Tag and SERP Preview Tool" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Meta Tag & Google SERP Preview Tool | Devntom Solutions",
    description: "Test title pixel width, Google search snippets, and Next.js metadata in your browser.",
    images: ["/og-tools.png"],
  },
};

const faqs = [
  {
    q: "Why does pixel width matter more than character count for Google titles?",
    a: "Google truncates search result titles at roughly 580–600 pixels on desktop, not a strict character limit. Wide uppercase letters like W or M use more horizontal space than narrow letters like i or l.",
  },
  {
    q: "What is the recommended length for meta descriptions?",
    a: "Keep meta descriptions around 120 to 155 characters (up to ~920 pixels on desktop and ~680 pixels on mobile) with the clearest value proposition in the first 120 characters.",
  },
  {
    q: "Does this SERP previewer generate Next.js App Router Metadata code?",
    a: "Yes. Switch between the Next.js Metadata tab to copy a typed export const metadata object (including canonical, Open Graph, and Twitter tags) or the raw HTML <meta> tags.",
  },
  {
    q: "Does Google always display the exact title and meta description I write?",
    a: "Not always—Google may rewrite titles or snippets based on search query context or missing H1 alignment, but clean, concise titles under 580px with clear intent match dramatically reduce unwanted rewrites.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${URL}#webpage`,
    url: URL,
    name: "SEO Meta Tag & Google SERP Preview Tool",
    description:
      "Browser-based Google SERP snippet simulator, pixel width meter, and Next.js Metadata / HTML tag exporter.",
    speakable: SPEAKABLE_SPEC,
    isPartOf: { "@id": "https://www.devntomsolutions.com/#website" },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "SEO Meta Tag & Google SERP Preview Tool",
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
      { "@type": "ListItem", position: 3, name: "SEO SERP Preview", item: URL },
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
            <span className="text-slate-200">SEO Meta &amp; SERP Preview</span>
          </nav>
          <h1 className="max-w-3xl text-4xl font-black tracking-[-0.03em] sm:text-6xl">
            SEO Meta Tag &amp; <span className="text-sky-400">Google SERP Preview</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300">
            Test how your page title, URL breadcrumb, and meta description appear on Google desktop and mobile before publishing—then export clean Next.js Metadata or HTML tags in one click.
          </p>
          <div className="mt-10">
            <SerpPreviewClient />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16">
        <h2 className="text-3xl font-black tracking-tight">How to write search snippets that earn clicks</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {[
            ["Lead with search intent", "Put the core service, city, or product category at the front of the title tag before your brand name."],
            ["Prove relevance fast", "Use the meta description to answer who the page is for, what outcome it delivers, and the next action."],
            ["Keep canonicals clean", "Use one consistent lowercase HTTPS URL with Open Graph titles synced to avoid duplicate social cards."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-black tracking-tight">SERP preview &amp; meta tag FAQs</h2>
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
        eyebrow="Technical SEO & migrations"
        headingPrefix="Want higher organic"
        headingAccent="search"
        headingBold="visibility?"
        description="Devntom Solutions audits site architecture, Core Web Vitals, schema markup, and commercial landing pages to turn search impressions into qualified enquiries."
        secondaryHref="/services/seo-optimization"
        secondaryLabel="SEO services"
      />
    </main>
  );
}
