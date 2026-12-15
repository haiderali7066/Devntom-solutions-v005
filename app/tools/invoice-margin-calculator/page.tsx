import type { Metadata } from "next";
import Link from "next/link";
import MarginCalculatorClient from "./MarginCalculatorClient";
import ConversionFunnel from "@/components/ConversionFunnel";
import RelatedToolsAndGuides from "../RelatedToolsAndGuides";
import { SPEAKABLE_SPEC, faqPageNode, toJsonLdScript } from "@/lib/seo-schema";

const URL = "https://www.devntomsolutions.com/tools/invoice-margin-calculator";

export const metadata: Metadata = {
  title: "Margin, Markup & VAT Invoice Calculator",
  description:
    "Set selling prices from target gross margin, compare margin vs markup %, test discount impact, and compute VAT or GST invoice totals in SAR, PKR, GBP, or USD.",
  keywords: [
    "profit margin calculator",
    "margin vs markup calculator",
    "invoice tax margin calculator",
    "wholesale pricing calculator",
    "Saudi VAT Pakistan GST pricing calculator",
  ],
  alternates: { canonical: URL },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    title: "Profit Margin, Markup & Invoice Tax Calculator | Devntom Solutions",
    description:
      "Calculate wholesale or agency pricing, gross margin vs markup %, discounts, and VAT/GST invoice totals in seconds.",
    url: URL,
    siteName: "Devntom Solutions",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-tools.png", width: 1200, height: 630, alt: "Profit Margin and Invoice Tax Calculator" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@DevntomS18433",
    title: "Profit Margin, Markup & Invoice Tax Calculator | Devntom Solutions",
    description: "Free margin, markup, discount, and VAT/GST invoice calculator.",
    images: ["/og-tools.png"],
  },
};

const faqs = [
  {
    q: "What is the difference between gross profit margin and markup?",
    a: "Gross margin is profit divided by selling price (for example, cost 600 sold for 1,000 equals 40% margin). Markup is profit divided by cost (400 / 600 equals 66.7% markup). Confusing the two often underprices wholesale quotes.",
  },
  {
    q: "How does a discount affect gross margin?",
    a: "Discounts reduce the net selling price while unit cost stays fixed, compressing margin faster than expected. Entering a discount percentage lets you confirm your remaining profit before sending a client quote.",
  },
  {
    q: "Why is VAT or GST calculated on the net selling price rather than gross total?",
    a: "Sales taxes such as Saudi 15% VAT, UK 20% VAT, and Pakistan GST are collected on top of your discounted net selling price and remitted to the tax authority—they should never be counted as business margin.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${URL}#webpage`,
    url: URL,
    name: "Margin, Markup & VAT Invoice Calculator | Devntom Solutions",
    description: "Client-side profit margin, markup percentage, discount, and VAT/GST invoice calculator.",
    speakable: SPEAKABLE_SPEC,
    isPartOf: { "@id": "https://www.devntomsolutions.com/#website" },
    inLanguage: "en",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Profit Margin, Markup & Invoice Tax Calculator",
    url: URL,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    inLanguage: "en",
    featureList: [
      "Solves selling price from target gross profit margin %",
      "Shows side-by-side gross margin vs markup % and discount erosion",
      "Applies VAT/GST presets for Saudi Arabia (15%), Pakistan (16%/18%), UAE (5%), and UK (20%)",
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
      { "@type": "ListItem", position: 3, name: "Margin & Invoice Calculator", item: URL },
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
            <span className="text-slate-200">Margin &amp; Invoice Calculator</span>
          </nav>
          <h1 className="max-w-3xl text-4xl font-black tracking-[-0.03em] sm:text-6xl">
            Profit Margin, Markup &amp; <span className="text-sky-400">Invoice Tax</span> Calculator
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300">
            Set profitable selling prices from target gross margin, test how discounts affect net profit, and generate full VAT or GST invoice totals in SAR, PKR, GBP, or USD.
          </p>
          <div className="mt-10">
            <MarginCalculatorClient />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16">
        <div data-aeo-summary="true" className="mb-10 rounded-2xl border border-blue-200 bg-slate-50 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">Quick overview</p>
          <p className="mt-2 text-base leading-relaxed text-slate-700">
            The Margin &amp; Invoice Calculator solves selling price from your target gross margin percentage, compares markup vs. margin side by side, shows how discounts compress profit, and computes VAT or GST invoice totals locally in SAR, PKR, GBP, or USD.
          </p>
        </div>

        <h2 className="text-3xl font-black tracking-tight">Quick margin vs. markup reference</h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="px-4 py-3">Gross Margin</th>
                <th className="px-4 py-3">Equivalent Markup</th>
                <th className="px-4 py-3">Selling Price on 100 Cost</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["20%", "25.0%", "125.00"],
                ["30%", "42.9%", "142.86"],
                ["40%", "66.7%", "166.67"],
                ["50%", "100.0%", "200.00"],
              ].map(([m, mk, p]) => (
                <tr key={m} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-semibold text-blue-700">{m}</td>
                  <td className="px-4 py-3 text-slate-700">{mk}</td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-600">{p}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-black tracking-tight">Margin &amp; invoice pricing FAQs</h2>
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
          { href: "/tools/vat-calculator", title: "Country VAT & GST Calculators", description: "Add or extract VAT across Saudi Arabia, UAE, Pakistan, Bahrain, Oman, and Australia." },
          { href: "/tools/zatca-qr-code-generator", title: "ZATCA QR Code Generator", description: "Turn final Saudi invoice totals and 15% VAT amounts into compliant QR codes." },
        ]}
        guides={[
          { href: "/blog/gross-margin-vs-markup-pricing-mistakes", title: "Margin vs. markup pricing mistakes", description: "Why 30% markup is only 23.1% gross margin—and how discounts shrink profit faster." },
          { href: "/blog/custom-software-vs-off-the-shelf-crm-erp", title: "Custom software vs off-the-shelf CRM and ERP", description: "When growing wholesale and service teams outgrow spreadsheets and SaaS tiers." },
        ]}
      />

      <ConversionFunnel
        eyebrow="ERP, POS & wholesale SaaS"
        headingPrefix="Need custom pricing"
        headingAccent="and ERP"
        headingBold="invoicing?"
        description="Devntom Solutions builds wholesale inventory, POS, and multi-warehouse ERP systems—proven across Khas Pure Food and Inventoven."
        secondaryHref="/industries/retail-and-ecommerce"
        secondaryLabel="Retail & e-commerce"
      />
    </main>
  );
}
