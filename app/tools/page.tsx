import type { Metadata } from "next";
import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import { Poppins, Roboto, Playwrite_CA } from "next/font/google";
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Calculator,
  Check,
  Film,
  Percent,
  Plus,
  QrCode,
  Receipt,
  Route as RouteIcon,
  SearchCheck,
  TrendingUp,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import ConversionFunnel from "@/components/ConversionFunnel";
import { SPEAKABLE_SPEC, faqPageNode, toJsonLdScript } from "@/lib/seo-schema";

/* /tools: ONE server file. Metadata, structured data, design and a CSS-only topic filter.
   Everything lives in app/tools (nothing in lib). To add a tool, add one object to TOOLS below. */

const pop = Poppins({ subsets: ["latin"], weight: ["200", "300", "400", "600", "700"], display: "swap" });
const rob = Roboto({ subsets: ["latin"], weight: ["300", "400", "500", "700"], display: "swap" });
const pw = Playwrite_CA({ weight: "400", display: "swap" });

const BASE = "https://www.devntomsolutions.com";
const TITLE = "10 Free Online Tools for SEO, Video, Websites, VAT & ROI";
const FULL_TITLE = `${TITLE} | Devntom Solutions`;
const DESC =
  "Ten free browser-based tools from Devntom Solutions: HTML to Video Converter, Redirect Map Generator, Google SERP Preview, JSON-LD Schema Generator, WhatsApp Link & QR Builder, ROI Break-Even Calculator, Website Cost Calculator, Margin Calculator, VAT Calculator and ZATCA QR Generator.";

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: TITLE,
  description: DESC,
  keywords: [
    "Devntom Solutions online tools",
    "free browser business tools",
    "HTML to video converter online",
    "SEO SERP preview and JSON-LD generator",
    "WhatsApp link and QR code generator",
    "website ROI and margin calculator",
    "Saudi ZATCA and VAT tools",
  ],
  alternates: { canonical: "/tools" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    type: "website", url: `${BASE}/tools`, siteName: "Devntom Solutions", title: FULL_TITLE, description: DESC,
    images: [{ url: "/og-tools.png", width: 1200, height: 630, alt: "Devntom Solutions online tools" }],
  },
  twitter: { card: "summary_large_image", site: "@DevntomS18433", title: FULL_TITLE, description: DESC, images: ["/og-tools.png"] },
};

/* ---- the tools: one object each. `slug` is the folder name inside app/tools ---- */
type ToolIcon = ComponentType<{ size?: number; strokeWidth?: number; className?: string; "aria-hidden"?: boolean | "true" | "false" }>;

type Tool = {
  slug: string;
  name: string;
  topic: "SEO and migration" | "Planning" | "Tax and invoicing";
  icon: ToolIcon;
  summary: string;
  points: string[];
  tags: string[];
  visual: "redirect" | "serp" | "schema" | "cost" | "roi" | "whatsapp" | "video" | "vat" | "qr" | "margin";
};

const TOPICS = ["SEO and migration", "Planning", "Tax and invoicing"] as const;

const TOOLS: Tool[] = [
  {
    slug: "redirect-map-generator", name: "Redirect Map Generator", topic: "SEO and migration", icon: RouteIcon, visual: "redirect",
    summary: "Moving or rebuilding a website? Turn a list of old and new URLs into ready-to-use redirect rules, so you keep your rankings and visitors.",
    points: ["Start from a simple CSV of old and new URLs", "Export rules for Next.js, Nginx and Apache", "Avoid broken links after a migration"],
    tags: ["301 redirects", "Migration", "SEO"],
  },
  {
    slug: "seo-meta-serp-preview", name: "SEO Meta & SERP Preview", topic: "SEO and migration", icon: SearchCheck, visual: "serp",
    summary: "Preview Google desktop and mobile search snippets, check pixel widths against truncation limits, and copy Next.js Metadata or HTML meta tags.",
    points: ["Measures ~580px title & ~920px snippet width", "Desktop and mobile SERP layout toggle", "One-click Next.js Metadata or HTML copy"],
    tags: ["SERP", "Meta tags", "Next.js"],
  },
  {
    slug: "schema-markup-generator", name: "JSON-LD Schema Generator", topic: "SEO and migration", icon: Braces, visual: "schema",
    summary: "Generate Schema.org JSON-LD blocks for FAQPage, LocalBusiness, Service, Article, and BreadcrumbList so search engines and AI cite you accurately.",
    points: ["Multi-row FAQPage & BreadcrumbList builders", "Copy <script> tags or raw JSON instantly", "Supports Google SEO & AI search (GEO)"],
    tags: ["Schema.org", "JSON-LD", "AEO / GEO"],
  },
  {
    slug: "website-cost-calculator", name: "Website Cost Calculator", topic: "Planning", icon: Calculator, visual: "cost",
    summary: "Choose the pages and features you need and get a realistic estimate for your website project before you speak to anyone.",
    points: ["Pick pages, features and design level", "See what drives the price in PKR, SAR, GBP or USD", "Use the result to brief an agency"],
    tags: ["Budget", "Estimate", "Web design"],
  },
  {
    slug: "roi-break-even-calculator", name: "ROI & Break-Even Calculator", topic: "Planning", icon: TrendingUp, visual: "roi",
    summary: "Model monthly profit uplift, staff hours saved, payback month, and 12-month net ROI before investing in a website redesign or AI automation.",
    points: ["Website CRO mode & AI automation mode", "12-month cumulative net cashflow chart", "Supports USD, PKR, SAR and GBP"],
    tags: ["ROI", "Payback", "Automation"],
  },
  {
    slug: "whatsapp-link-qr-generator", name: "WhatsApp Link & QR Generator", topic: "Planning", icon: FaWhatsapp, visual: "whatsapp",
    summary: "Build clean click-to-chat wa.me links with pre-filled starter messages and download print-ready PNG or vector SVG QR codes.",
    points: ["Presets for Pakistan (+92), KSA (+966) & UK (+44)", "Pre-filled enquiry templates + HTML button snippet", "Instant PNG & scalable SVG QR downloads"],
    tags: ["WhatsApp", "wa.me", "QR code"],
  },
  {
    slug: "html-to-video-converter", name: "HTML to MP4 Video Studio", topic: "Planning", icon: Film, visual: "video",
    summary: "Convert uploaded .html files and CSS animations into real H.264 MP4 videos right in your browser with mobile-first framing.",
    points: ["Reels (9:16), Landscape (16:9) & Square (1:1) presets", "Interactive touch & mouse custom viewport cropper", "Local WebCodecs H.264 MP4 + MediaRecorder export"],
    tags: ["HTML to MP4", "Reels / 16:9", "Custom Crop"],
  },
  {
    slug: "vat-calculator", name: "VAT Calculator", topic: "Tax and invoicing", icon: Percent, visual: "vat",
    summary: "Add VAT to a price or take it out of a total, and see the net, VAT and gross amounts at a glance, with country-specific rates.",
    points: ["Add or remove VAT in one step", "Net, VAT and gross shown clearly", "Dedicated pages for 20+ countries"],
    tags: ["VAT", "GST", "Pricing"],
  },
  {
    slug: "zatca-qr-code-generator", name: "ZATCA QR Code Generator", topic: "Tax and invoicing", icon: QrCode, visual: "qr",
    summary: "Create the QR code for Saudi e-invoices from your seller and invoice details, encoded in the TLV and Base64 format ZATCA expects.",
    points: ["Built for Saudi Arabia (ZATCA e-invoicing)", "TLV and Base64 encoding handled for you", "Download the QR code or decode Phase 1/2 payloads"],
    tags: ["Saudi Arabia", "E-invoicing", "QR code"],
  },
  {
    slug: "invoice-margin-calculator", name: "Margin & Invoice Calculator", topic: "Tax and invoicing", icon: Receipt, visual: "margin",
    summary: "Solve selling price from target gross margin, compare margin vs. markup %, apply discounts, and compute full VAT/GST invoice totals.",
    points: ["Margin-to-markup solver + discount guardrails", "Presets for KSA (15%), PK (16%/18%) & UK (20%)", "Copyable quote breakdown with tax split"],
    tags: ["Margin", "Markup", "Invoicing"],
  },
];

/* ---- little illustrations, pure CSS/SVG, one per tool ---- */
const bar = (w: string, c = "bg-white/25") => <i className={`block h-2 rounded-full ${c}`} style={{ width: w }} />;

function Visual({ kind }: { kind: Tool["visual"] }): ReactNode {
  if (kind === "redirect")
    return (
      <div className="space-y-2.5">
        {[["/old-services", "/services"], ["/blog/2019/post", "/blog/new-post"], ["/about-us.html", "/about"]].map(([a, b]) => (
          <div key={a} className="flex items-center gap-3 rounded-[6px] border border-white/10 bg-white/[.05] px-3 py-2.5 font-mono text-[11px] text-[#CFE2FF]">
            <span className="min-w-0 flex-1 truncate text-white/60 line-through decoration-white/25">{a}</span>
            <ArrowRight size={13} className="shrink-0 text-[#4D8BFF]" aria-hidden="true" />
            <span className="min-w-0 flex-1 truncate text-white">{b}</span>
            <span className="rounded bg-[#10B981]/20 px-1.5 py-0.5 text-[10px] text-[#34D399]">301</span>
          </div>
        ))}
      </div>
    );
  if (kind === "serp")
    return (
      <div className="rounded-[8px] border border-white/10 bg-white p-4 text-left text-[#0B1F3B]">
        <div className="flex items-center justify-between text-[10px] text-slate-500">
          <span>devntomsolutions.com › services</span>
          <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-semibold text-emerald-700">492px / 580px</span>
        </div>
        <p className="mt-1.5 truncate text-sm font-semibold text-[#1a0dab]">Custom Software &amp; Web Development | Devntom</p>
        <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-600">
          Engineering fast Next.js websites, custom CRM/ERP portals, and SEO systems for teams in Lahore, Riyadh &amp; London.
        </p>
      </div>
    );
  if (kind === "schema")
    return (
      <div className="rounded-[8px] border border-white/10 bg-[#02050B]/70 p-4 font-mono text-[11px] leading-relaxed text-[#9FD0FF]">
        <div className="mb-2 flex items-center justify-between text-[10px] text-[#34D399]">
          <span>application/ld+json</span>
          <span>FAQPage · Service</span>
        </div>
        <div>{`{ "@type": "FAQPage",`}</div>
        <div className="pl-3 text-white/75">{`"mainEntity": [ ... ]`}</div>
        <div>{`}`}</div>
      </div>
    );
  if (kind === "vat")
    return (
      <div className="rounded-[8px] border border-white/10 bg-white/[.05] p-4">
        <div className="mb-4 flex gap-1.5 text-[11px]"><span className="rounded-full bg-[#0A5CFF] px-3 py-1 text-white">Add VAT</span><span className="rounded-full border border-white/15 px-3 py-1 text-white/55">Remove VAT</span></div>
        {[["Net", "62%", "bg-white/45"], ["VAT", "11%", "bg-[#4D8BFF]"], ["Gross", "73%", "bg-[#0A5CFF]"]].map(([l, w, c]) => (
          <div key={l} className="mt-3 flex items-center gap-3 text-[11px] text-white/60"><span className="w-10">{l}</span><span className="h-2.5 flex-1 rounded-full bg-white/[.07]">{bar(w, c)}</span></div>
        ))}
      </div>
    );
  if (kind === "cost")
    return (
      <div className="rounded-[8px] border border-white/10 bg-white/[.05] p-4">
        {[["Pages", true], ["Online store", false], ["Blog and SEO", true], ["Custom design", true]].map(([l, on]) => (
          <div key={String(l)} className="flex items-center justify-between py-1.5 text-[12px] text-white/75"><span>{l}</span><span className={`relative h-4 w-8 rounded-full ${on ? "bg-[#0A5CFF]" : "bg-white/20"}`}><i className={`absolute top-0.5 h-3 w-3 rounded-full bg-white ${on ? "right-0.5" : "left-0.5"}`} /></span></div>
        ))}
        <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-white/55"><span>Estimated range</span><span className="h-2.5 w-24 rounded-full bg-gradient-to-r from-[#0A5CFF] to-[#00B4FF]" /></div>
      </div>
    );
  if (kind === "roi")
    return (
      <div className="rounded-[8px] border border-white/10 bg-white/[.05] p-4">
        <div className="mb-3 flex items-center justify-between text-[11px] text-[#CFE2FF]">
          <span>Payback: <b className="text-[#34D399]">2.8 mo</b></span>
          <span className="rounded bg-[#10B981]/20 px-2 py-0.5 font-mono text-[10px] text-[#34D399]">+310% ROI</span>
        </div>
        <div className="grid h-20 grid-cols-8 items-end gap-1.5">
          {[28, 18, 22, 36, 52, 68, 84, 100].map((h, idx) => (
            <span
              key={idx}
              className={`block rounded-t-sm ${idx < 2 ? "bg-[#4D8BFF]/55" : "bg-[#34D399]/85"}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    );
  if (kind === "whatsapp")
    return (
      <div className="flex items-center gap-4 rounded-[8px] border border-white/10 bg-white/[.05] p-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#10B981]/20 text-[#34D399]">
          <FaWhatsapp size={24} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1 space-y-2 text-[11px]">
          <p className="truncate font-mono text-white">wa.me/923256036838?text=Hi...</p>
          <div className="flex gap-2">
            <span className="rounded bg-[#10B981]/20 px-2 py-0.5 text-[10px] text-[#34D399]">Pre-filled</span>
            <span className="rounded bg-[#0A5CFF]/25 px-2 py-0.5 text-[10px] text-[#9FD0FF]">PNG &amp; SVG QR</span>
          </div>
        </div>
      </div>
    );
  if (kind === "margin")
    return (
      <div className="rounded-[8px] border border-white/10 bg-white/[.05] p-4">
        <div className="mb-3 flex items-center justify-between text-[11px] text-white/80">
          <span>Margin: <b className="text-[#34D399]">40%</b></span>
          <span>Markup: <b className="text-[#9FD0FF]">66.7%</b></span>
        </div>
        <div className="flex h-3 w-full overflow-hidden rounded-full bg-white/10">
          <span className="w-[52%] bg-white/45" />
          <span className="w-[35%] bg-[#34D399]" />
          <span className="w-[13%] bg-[#4D8BFF]" />
        </div>
        <div className="mt-3 flex justify-between text-[10px] text-white/55">
          <span>Cost</span>
          <span>Gross profit</span>
          <span>VAT / GST</span>
        </div>
      </div>
    );
  if (kind === "video")
    return (
      <div className="rounded-[8px] border border-white/10 bg-white/[.05] p-4">
        <div className="mb-3 flex items-center justify-between text-[10px] text-[#CFE2FF]">
          <span className="font-mono">1920×1080 · 30fps</span>
          <span className="rounded bg-[#10B981]/20 px-2 py-0.5 font-mono text-[#34D399]">.WEBM / .MP4</span>
        </div>
        <div className="rounded-md border border-white/15 bg-[#02050B]/80 px-3 py-2.5 font-mono text-[11px] text-[#9FD0FF]">
          <div className="text-white/55">{`<div class="stage">`}</div>
          <div className="pl-3 text-white">{`<h1>Animated Hero</h1>`}</div>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
            <span className="block h-full w-2/3 rounded-full bg-gradient-to-r from-[#0A5CFF] to-[#34D399]" />
          </span>
          <span className="font-mono text-[10px] text-white/70">04.0s / 06.0s</span>
        </div>
      </div>
    );
  const cells = [1,1,1,0,1,0,1,1,1, 1,0,1,0,0,1,1,0,1, 1,1,1,0,1,1,1,1,1, 0,0,0,0,1,0,0,0,0, 1,0,1,1,0,1,0,1,1, 0,1,0,0,1,1,0,0,1, 1,1,1,0,0,1,1,0,1, 1,0,1,0,1,0,0,1,0, 1,1,1,0,1,1,1,0,1];
  return (
    <div className="flex items-center gap-5">
      <div className="grid shrink-0 grid-cols-9 gap-[3px] rounded-[8px] bg-white p-3" aria-hidden="true">{cells.map((c, i) => <i key={i} className={`block h-3 w-3 rounded-[2px] ${c ? "bg-[#0B1F3B]" : "bg-transparent"}`} />)}</div>
      <div className="min-w-0 flex-1 space-y-2.5 font-mono text-[11px] text-white/60">
        {["Seller name", "VAT number", "Timestamp", "Total and VAT"].map((l) => <div key={l} className="flex items-center gap-2"><Check size={12} className="shrink-0 text-[#34D399]" aria-hidden="true" />{l}</div>)}
        <span className="inline-block rounded bg-[#0A5CFF]/25 px-2 py-0.5 text-[10px] text-[#9FD0FF]">TLV · Base64</span>
      </div>
    </div>
  );
}

/* ---- styles: animation + CSS-only filter (radio buttons and :has(), no client JS) ---- */
const filterCss =
  TOPICS.map((t, i) => `.tl-wrap:has(#t-${i}:checked) .tl-item:not([data-topic="${t}"]){display:none}`).join("");
const css =
  ".tl-aur{will-change:transform;animation:tl-aur 20s ease-in-out infinite alternate}@keyframes tl-aur{to{transform:translate3d(7%,-5%,0) scale(1.18)}}" +
  ".tl-grid{background-image:linear-gradient(rgba(96,165,250,.13) 1px,transparent 1px),linear-gradient(90deg,rgba(96,165,250,.13) 1px,transparent 1px);background-size:72px 72px;-webkit-mask-image:radial-gradient(ellipse 80% 80% at 50% 0%,#000 20%,transparent 75%);mask-image:radial-gradient(ellipse 80% 80% at 50% 0%,#000 20%,transparent 75%)}" +
  ".tl-up{opacity:0;animation:tl-up .9s cubic-bezier(.16,1,.3,1) forwards;animation-delay:var(--d,0s)}@keyframes tl-up{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}" +
  ".tl-line{display:block;overflow:hidden;padding-bottom:.12em}.tl-line>span{display:block;transform:translateY(112%);animation:tl-ln 1.1s cubic-bezier(.16,1,.3,1) forwards;animation-delay:var(--d,0s)}@keyframes tl-ln{to{transform:none}}" +
  filterCss +
  "@media (prefers-reduced-motion:reduce){.tl-aur{animation:none}.tl-up{opacity:1;animation:none}.tl-line>span{transform:none;animation:none}}";

const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B4FF] focus-visible:ring-offset-2";
const d = (s: number) => ({ ["--d" as string]: `${s}s` });

const toolFaqs = [
  [
    "Are Devntom Solutions online tools free and private?",
    "Yes. Every utility on this page runs completely free with zero sign-up required, and calculations execute inside your browser without uploading sensitive URLs, VAT numbers or invoice amounts to our servers.",
  ],
  [
    "Who are these tools built for?",
    "They are designed for web developers, technical SEOs, founders scoping budgets or ROI in Pakistan, Saudi Arabia or the UK, marketing teams building WhatsApp funnels, and finance teams handling VAT or ZATCA Phase 1 QR codes.",
  ],
  [
    "Can Devntom Solutions build a custom calculator or internal tool for our website?",
    "Yes. We build interactive pricing calculators, compliance tools, lead-qualification wizards and internal workflow utilities tailored to your business rules and integrated with your CRM.",
  ],
] as const;

export default function ToolsPage() {
  const url = `${BASE}/tools`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: FULL_TITLE,
        description: DESC,
        inLanguage: "en",
        speakable: SPEAKABLE_SPEC,
        isPartOf: { "@type": "WebSite", "@id": `${BASE}/#website`, url: BASE, name: "Devntom Solutions" },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#list` },
      },
      { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: BASE }, { "@type": "ListItem", position: 2, name: "Tools", item: url }] },
      {
        "@type": "ItemList", "@id": `${url}#list`, name: "Devntom Solutions online tools", numberOfItems: TOOLS.length,
        itemListElement: TOOLS.map((t, i) => ({
          "@type": "ListItem", position: i + 1, url: `${BASE}/tools/${t.slug}`,
          item: { "@type": "WebApplication", name: t.name, description: t.summary, url: `${BASE}/tools/${t.slug}`, applicationCategory: "BusinessApplication", operatingSystem: "Any (web browser)", publisher: { "@id": `${BASE}/#organization` } },
        })),
      },
      faqPageNode(toolFaqs, `${url}#faq`),
    ],
  };

  return (
    <main id="main" className={`${rob.className} overflow-x-clip bg-white text-[#1F2937]`}>
      <style>{css}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdScript(ld) }} />

      {/* HERO */}
      <section className="relative isolate overflow-hidden rounded-b-[2.5rem] bg-[#030A17] px-6 pb-24 pt-36 text-white md:rounded-b-[4rem] md:px-12 md:pb-28 md:pt-44">
        <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
          <div className="tl-aur absolute -left-[12%] -top-[22%] h-[60vw] max-h-[760px] w-[60vw] max-w-[760px] rounded-full bg-[#0052CC]/45 blur-[140px]" />
          <div className="tl-aur absolute -right-[10%] top-[6%] h-[44vw] max-h-[600px] w-[44vw] max-w-[600px] rounded-full bg-[#00B4FF]/25 blur-[130px]" style={{ animationDelay: "-8s", animationDuration: "26s" }} />
          <div className="tl-grid absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#030A17] to-transparent" />
        </div>
        <div className="mx-auto max-w-[1400px]">
          <nav aria-label="Breadcrumb" className="tl-up flex items-center gap-2 text-sm text-white/55">
            <Link href="/" className="transition hover:text-white">Home</Link><span aria-hidden="true">/</span><span className="text-white/85">Tools</span>
          </nav>
          <div className="tl-up mt-8 flex items-center gap-3" style={d(0.05)}><span className="h-px w-9 bg-[#00B4FF]" /><span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#7DB0FF]">Tools</span></div>
          <h1 className={`${pop.className} mt-6 max-w-4xl text-[clamp(2.5rem,6.6vw,6rem)] font-extralight leading-[1.02] tracking-[-0.04em]`}>
            <span className="tl-line" style={d(0.1)}><span>Small tools for</span></span>
            <span className="tl-line" style={d(0.22)}><span><b className="font-bold">big</b> <span className={`${pw.className} text-[0.6em] font-normal text-[#7DB0FF]`}>jobs</span></span></span>
          </h1>
          <p className="tl-up mt-8 max-w-xl text-lg font-light leading-relaxed text-white/70" style={d(0.35)}>Practical tools we built for ourselves and our clients: convert HTML animations to video, preview Google SERPs, generate JSON-LD schema, build WhatsApp QR links, model ROI, calculate VAT or margins, and migrate URLs cleanly.</p>
          <p className="tl-up mt-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[.05] px-5 py-2 text-sm text-[#CFE2FF]" style={d(0.45)}>{TOOLS.length} free tools<span aria-hidden="true" className="text-white/30">·</span>Built by Devntom Solutions</p>
        </div>
      </section>

      <div className="tl-wrap">
        {/* FILTER */}
        <section className="px-6 pt-14 md:px-12 md:pt-20" aria-label="Filter tools">
          <fieldset className="mx-auto max-w-[1400px]">
            <legend className="sr-only">Filter by topic</legend>
            <div className="flex flex-wrap gap-2">
              {[{ id: "t-all", label: "All tools", n: TOOLS.length, checked: true }, ...TOPICS.map((t, i) => ({ id: `t-${i}`, label: t, n: TOOLS.filter((x) => x.topic === t).length, checked: false }))].map((p) => (
                <span key={p.id} className="contents">
                  <input type="radio" name="topic" id={p.id} defaultChecked={p.checked} className="peer sr-only" />
                  <label htmlFor={p.id} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#CFE2FF] bg-white px-4 py-2 text-sm text-[#0B1F3B] transition duration-300 hover:border-[#0A5CFF] peer-checked:border-[#0A5CFF] peer-checked:bg-[#0A5CFF] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#00B4FF] peer-focus-visible:ring-offset-2">{p.label}<span className="text-xs opacity-60">{p.n}</span></label>
                </span>
              ))}
            </div>
          </fieldset>
        </section>

        {/* GRID */}
        <section className="px-6 py-12 md:px-12 md:py-16" aria-label="All tools">
          <ul className="mx-auto grid max-w-[1400px] gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TOOLS.map((t, i) => {
              const Icon = t.icon;
              return (
                <li key={t.slug} data-topic={t.topic} className="tl-item tl-up" style={d(0.08 + (i % 6) * 0.06)}>
                  <Link href={`/tools/${t.slug}`} className={`group flex h-full flex-col overflow-hidden rounded-[14px] border border-white/10 bg-[#071A33] text-white shadow-[0_24px_70px_rgba(7,26,51,.16)] transition duration-500 hover:-translate-y-1.5 hover:border-[#00B4FF]/40 ${ring}`}>
                    <div className="relative overflow-hidden border-b border-white/10 p-6">
                      <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[#0A5CFF]/30 blur-[70px] transition-opacity duration-500 group-hover:opacity-100" />
                      <div className="relative flex min-h-[155px] flex-col justify-center" aria-hidden="true"><Visual kind={t.visual} /></div>
                    </div>
                    <div className="flex flex-1 flex-col p-6 md:p-7">
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-white/15 bg-white/[.05] text-[#7DB0FF]"><Icon size={20} strokeWidth={1.7} aria-hidden="true" /></span>
                        <span className="rounded-full border border-white/15 bg-white/[.05] px-3 py-1 text-[11px] text-[#CFE2FF]">{t.topic}</span>
                      </div>
                      <h2 className={`${pop.className} mt-5 text-xl font-semibold tracking-[-0.02em]`}>{t.name}</h2>
                      <p className="mt-2.5 text-sm font-light leading-relaxed text-[#B8C9DE]">{t.summary}</p>
                      <ul className="mt-5 space-y-2 text-[13px] text-[#CFE2FF]">{t.points.map((p) => <li key={p} className="flex items-start gap-2"><Check size={14} className="mt-0.5 shrink-0 text-[#34D399]" aria-hidden="true" />{p}</li>)}</ul>
                      <ul className="mt-5 flex flex-wrap gap-1.5">{t.tags.map((g) => <li key={g} className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-[#9FB1C7]">{g}</li>)}</ul>
                      <span className="mt-auto inline-flex w-fit items-center gap-2 pt-6 text-sm font-medium text-white">Open the tool <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A5CFF] transition group-hover:bg-white group-hover:text-[#0B1F3B]"><ArrowUpRight size={16} aria-hidden="true" /></span></span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <section className="bg-white px-6 py-20 md:px-12 md:py-24" aria-label="Frequently asked questions">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className={`${pop.className} text-[clamp(2rem,3.6vw,3rem)] font-extralight leading-[1.05] tracking-[-0.03em] text-[#0B1F3B]`}>
              Tool <b className="font-bold">questions</b>
            </h2>
          </div>
          <div className="lg:col-span-8">
            {toolFaqs.map(([q, a]) => (
              <details key={q} className="group border-t border-[#CBD8EE] last:border-b">
                <summary className={`flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left ${ring} [&::-webkit-details-marker]:hidden`}>
                  <span className={`${pop.className} text-lg font-semibold text-[#0B1F3B] md:text-xl`}>{q}</span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#8FB0E8] text-[#0047AB] transition group-open:rotate-45 group-open:border-[#0047AB] group-open:bg-[#0047AB] group-open:text-white">
                    <Plus size={18} aria-hidden="true" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 font-light leading-relaxed text-[#3B4A63]">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ConversionFunnel
        eyebrow="Custom utilities"
        headingPrefix="Need a tool"
        headingAccent="like"
        headingBold="these?"
        description="Need a custom pricing calculator, tax validation workflow or interactive lead magnet embedded on your own site? Share your inputs and rules for a scoped plan and quote."
        secondaryHref="/services/custom-software-development"
        secondaryLabel="Custom software"
      />
    </main>
  );
}
