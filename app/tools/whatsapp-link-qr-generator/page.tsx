import type { Metadata } from "next";
import Link from "next/link";
import WhatsappQrClient from "./WhatsappQrClient";
import ConversionFunnel from "@/components/ConversionFunnel";
import RelatedToolsAndGuides from "../RelatedToolsAndGuides";
import { SPEAKABLE_SPEC, faqPageNode, toJsonLdScript } from "@/lib/seo-schema";

const URL = "https://www.devntomsolutions.com/tools/whatsapp-link-qr-generator";

export const metadata: Metadata = {
  title: "WhatsApp Link & QR Code Builder",
  description:
    "Create clean wa.me click-to-chat WhatsApp links with pre-filled messages and download print-ready PNG or SVG QR codes locally in your browser.",
  keywords: [
    "WhatsApp link generator",
    "wa.me link builder",
    "WhatsApp QR code generator",
    "pre-filled WhatsApp message link",
    "click to chat WhatsApp link Pakistan Saudi UK",
  ],
  alternates: { canonical: URL },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    title: "WhatsApp Link & QR Code Generator | Devntom Solutions",
    description:
      "Generate click-to-chat wa.me URLs with pre-filled customer messages and print-ready PNG/SVG QR codes in seconds.",
    url: URL,
    siteName: "Devntom Solutions",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-tools.png", width: 1200, height: 630, alt: "WhatsApp Link and QR Code Generator" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@DevntomS18433",
    title: "WhatsApp Link & QR Code Generator | Devntom Solutions",
    description: "Free wa.me click-to-chat link and QR code generator.",
    images: ["/og-tools.png"],
  },
};

const faqs = [
  {
    q: "How does a wa.me WhatsApp link work?",
    a: "WhatsApp's official click-to-chat format combines https://wa.me/ with your full international phone number (digits only, without + or leading zeros) plus an optional ?text= query parameter containing your URL-encoded starter message.",
  },
  {
    q: "Can I print the downloaded QR code on menus, storefronts, or invoices?",
    a: "Yes. Download the SVG version for sharp infinite scaling in print design (menus, banners, clinic desks, packaging) or use the PNG file directly on websites and social posts.",
  },
  {
    q: "Should I include leading zeros in my local phone number?",
    a: "No. WhatsApp links require E.164 international format without leading zeros—for example, +92 0325 6036838 becomes 923256036838. This tool automatically strips leading zeros and spaces for you.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${URL}#webpage`,
    url: URL,
    name: "WhatsApp Link & QR Code Builder | Devntom Solutions",
    description: "Create click-to-chat WhatsApp URLs and PNG/SVG QR codes directly in your browser.",
    speakable: SPEAKABLE_SPEC,
    isPartOf: { "@id": "https://www.devntomsolutions.com/#website" },
    inLanguage: "en",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "WhatsApp Link & QR Code Generator",
    url: URL,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    inLanguage: "en",
    featureList: [
      "Builds clean wa.me click-to-chat links with E.164 formatting",
      "Supports pre-filled enquiry messages and HTML button snippets",
      "Exports print-ready vector SVG and PNG QR codes locally",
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
      { "@type": "ListItem", position: 3, name: "WhatsApp Link & QR Generator", item: URL },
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
            <span className="text-slate-200">WhatsApp Link &amp; QR Generator</span>
          </nav>
          <h1 className="max-w-3xl text-4xl font-black tracking-[-0.03em] sm:text-6xl">
            WhatsApp <span className="text-sky-400">Link &amp; QR Code</span> Generator
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300">
            Turn any phone number into a friction-free WhatsApp click-to-chat link with a pre-filled starter message and print-ready PNG or SVG QR code—processed 100% locally in your browser.
          </p>
          <div className="mt-10">
            <WhatsappQrClient />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16">
        <div data-aeo-summary="true" className="mb-10 rounded-2xl border border-blue-200 bg-slate-50 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">Quick overview</p>
          <p className="mt-2 text-base leading-relaxed text-slate-700">
            The WhatsApp Link &amp; QR Code Generator formats international phone numbers (Pakistan +92, Saudi Arabia +966, UK +44, and global E.164 codes) into clean <code className="rounded bg-slate-200 px-1.5 py-0.5 text-sm">https://wa.me/</code> URLs with pre-filled messages, HTML snippets, and downloadable PNG or scalable SVG QR codes—entirely inside your browser.
          </p>
        </div>

        <h2 className="text-3xl font-black tracking-tight">How to boost replies with pre-filled messages</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {[
            ["Differentiate campaigns", "Use slightly different starter text on Instagram bio links vs website buttons so your team immediately knows where each lead came from."],
            ["Keep it natural", "Write a 1-sentence prompt customers feel comfortable sending as-is without awkward placeholders."],
            ["Pair with AI triage", "High-volume businesses can connect WhatsApp Business API to route bookings and FAQs straight into a CRM."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-7">
          <h2 className="text-xl font-black tracking-tight text-slate-900">Where teams place WhatsApp QR codes</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Restaurants, clinics, packaging labels, and B2B showrooms print vector SVG QR codes on receipts, counter standees, and delivery boxes so customers scan once to reorder, book follow-ups, or ask support questions without typing a phone number manually.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-black tracking-tight">WhatsApp link &amp; QR FAQs</h2>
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
          { href: "/tools/html-to-video-converter", title: "HTML to MP4 Video Studio", description: "Turn interactive product promos into 9:16 Reels that drive WhatsApp enquiries." },
          { href: "/tools/roi-break-even-calculator", title: "ROI & Break-Even Calculator", description: "Forecast payback when automating WhatsApp lead qualification into your CRM." },
        ]}
        guides={[
          { href: "/blog/whatsapp-automation-for-sales-and-support-teams", title: "WhatsApp automation without sounding robotic", description: "How teams across Pakistan, Saudi Arabia, and the UK reply faster with clean routing." },
          { href: "/blog/why-your-website-gets-traffic-but-no-enquiries", title: "Lots of visitors, almost no leads", description: "Five conversion leaks—including buried WhatsApp links—that lower enquiry rates." },
        ]}
      />

      <ConversionFunnel
        eyebrow="WhatsApp & CRM automation"
        headingPrefix="Want automated"
        headingAccent="WhatsApp"
        headingBold="lead capture?"
        description="We integrate official WhatsApp Business workflows, AI qualification assistants, and CRM pipelines so customer chats turn directly into booked orders."
        secondaryHref="/services/ai-automation"
        secondaryLabel="AI automation"
      />
    </main>
  );
}
