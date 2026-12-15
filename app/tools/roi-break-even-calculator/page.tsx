import type { Metadata } from "next";
import Link from "next/link";
import RoiCalculatorClient from "./RoiCalculatorClient";
import ConversionFunnel from "@/components/ConversionFunnel";
import RelatedToolsAndGuides from "../RelatedToolsAndGuides";
import { SPEAKABLE_SPEC, faqPageNode, toJsonLdScript } from "@/lib/seo-schema";

const URL = "https://www.devntomsolutions.com/tools/roi-break-even-calculator";

export const metadata: Metadata = {
  title: "Website & AI Automation ROI Calculator",
  description:
    "Calculate break-even payback month, monthly profit uplift, and 12-month ROI for a website redesign or AI workflow in USD, PKR, SAR, or GBP.",
  keywords: [
    "website ROI calculator",
    "software automation ROI calculator",
    "break-even payback calculator",
    "CRO conversion rate ROI",
    "AI workflow savings calculator",
  ],
  alternates: { canonical: URL },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    title: "Website & Software Automation ROI Calculator | Devntom Solutions",
    description:
      "Model break-even months and 12-month ROI for CRO website redesigns or custom AI & CRM automation in USD, PKR, SAR, and GBP.",
    url: URL,
    siteName: "Devntom Solutions",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-tools.png", width: 1200, height: 630, alt: "Website and Software ROI Calculator" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@DevntomS18433",
    title: "Website & Software Automation ROI Calculator | Devntom Solutions",
    description: "Estimate payback months and 12-month ROI locally in your browser.",
    images: ["/og-tools.png"],
  },
};

const faqs = [
  {
    q: "How is break-even payback period calculated?",
    a: "Payback period divides your upfront project investment by the net incremental monthly gain—either new gross margin from improved conversion rates, or monthly staff hours saved plus faster lead capture.",
  },
  {
    q: "Why does the Website ROI tab ask for Gross Margin % instead of only revenue?",
    a: "Revenue uplift is misleading if product fulfilment or cost of goods eats half the sale. Multiplying incremental orders by your gross margin % ensures your ROI forecast reflects actual cash available to pay back the build.",
  },
  {
    q: "Which currencies are supported?",
    a: "You can toggle instant regional presets for USD ($), Pakistani Rupees (PKR), Saudi Riyals (SAR), and British Pounds (GBP), or adjust any input manually.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${URL}#webpage`,
    url: URL,
    name: "Website & AI Automation ROI Calculator | Devntom Solutions",
    description: "Interactive payback and 12-month ROI calculator for websites and custom business automation.",
    speakable: SPEAKABLE_SPEC,
    isPartOf: { "@id": "https://www.devntomsolutions.com/#website" },
    inLanguage: "en",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Website & Software Automation ROI Calculator",
    url: URL,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    inLanguage: "en",
    featureList: [
      "Models Website CRO uplift and AI workflow automation time savings",
      "Calculates payback month and 12-month cumulative net cashflow",
      "Supports USD, PKR, SAR, and GBP presets",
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
      { "@type": "ListItem", position: 3, name: "ROI & Break-Even Calculator", item: URL },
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
            <span className="text-slate-200">ROI &amp; Break-Even Calculator</span>
          </nav>
          <h1 className="max-w-3xl text-4xl font-black tracking-[-0.03em] sm:text-6xl">
            Website &amp; Automation <span className="text-sky-400">ROI Calculator</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300">
            Before committing budget to a redesign, custom CRM, or AI workflow, model your monthly profit impact, break-even month, and 12-month net return in USD, PKR, SAR, or GBP.
          </p>
          <div className="mt-10">
            <RoiCalculatorClient />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16">
        <div data-aeo-summary="true" className="mb-10 rounded-2xl border border-blue-200 bg-slate-50 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">Quick overview</p>
          <p className="mt-2 text-base leading-relaxed text-slate-700">
            The Website &amp; AI Automation ROI Calculator estimates how many months a redesign, custom portal, or workflow automation takes to break even—factoring in gross profit margin (not just revenue), staff hours recovered, and regional presets for USD, PKR, SAR, and GBP.
          </p>
        </div>

        <h2 className="text-3xl font-black tracking-tight">What separates high-ROI software from sunk cost</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {[
            ["Fix bottlenecks first", "Automating or redesigning a flow with zero customer demand wastes budget; focus on pages and queues where leads already arrive."],
            ["Account for margin", "Always calculate return on gross profit rather than top-line revenue so pricing decisions stay grounded."],
            ["Ship in phases", "Launch core conversion or automation milestones in 4–6 weeks so payback starts compounding early."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-7">
          <h2 className="text-xl font-black tracking-tight text-slate-900">The break-even formula used above</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            We divide your project investment by monthly net benefit (new gross profit or hourly payroll saved minus any ongoing tool or care fee). A project costing 15,000 SAR that generates 5,000 SAR in extra monthly gross margin breaks even in 3.0 months and returns 45,000 SAR net over 12 months.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-black tracking-tight">ROI calculator FAQs</h2>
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
          { href: "/tools/website-cost-calculator", title: "Website Cost Calculator", description: "Estimate build ranges in PKR, SAR, and GBP before testing payback periods." },
          { href: "/tools/invoice-margin-calculator", title: "Margin & Invoice Calculator", description: "Confirm true gross margin % after discounts before entering ROI assumptions." },
        ]}
        guides={[
          { href: "/blog/how-to-calculate-website-and-automation-roi", title: "How to tell if a website or AI workflow pays for itself", description: "Why gross profit margin and Phase 1 scoping determine real break-even speed." },
          { href: "/blog/ai-automation-business-processes", title: "Five business processes you can automate with AI", description: "High-frequency repetitive workflows where teams recover hours fastest." },
        ]}
      />

      <ConversionFunnel
        eyebrow="ROI-focused engineering"
        headingPrefix="Build systems that"
        headingAccent="pay for"
        headingBold="themselves."
        description="Share your target outcome and budget range. We will scope the leanest Phase 1 build designed to reach break-even fast."
        secondaryHref="/tools/website-cost-calculator"
        secondaryLabel="Estimate website cost"
      />
    </main>
  );
}
