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
  Crop,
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
const TITLE = "Free SEO, Video, VAT & ROI Tools";
const FULL_TITLE = `${TITLE} | Devntom Solutions`;
const DESC =
  "Eleven free browser tools by Devntom Solutions: Meta Ads 3-Size Cropper, HTML to MP4 Studio, Redirect Map, SERP Preview, Schema, WhatsApp QR, VAT, Margin & ROI Calculators.";

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: TITLE,
  description: DESC,
  keywords: [
    "Devntom Solutions online tools",
    "free browser business tools",
    "Meta Ads 3 size image cropper",
    "HTML to MP4 video converter online",
    "SEO SERP preview and JSON-LD generator",
    "WhatsApp link and QR code generator",
    "website cost and ROI calculator",
    "Saudi ZATCA QR and VAT calculator",
    "301 redirect map generator",
  ],
  alternates: { canonical: "/tools" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${BASE}/tools`,
    siteName: "Devntom Solutions",
    title: FULL_TITLE,
    description: DESC,
    images: [{ url: "/og-tools.png", width: 1200, height: 630, alt: "Devntom Solutions online tools" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@DevntomS18433",
    title: FULL_TITLE,
    description: DESC,
    images: ["/og-tools.png"],
  },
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
  visual: "redirect" | "serp" | "schema" | "cost" | "roi" | "whatsapp" | "video" | "meta-crop" | "vat" | "qr" | "margin";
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
    summary: "Convert uploaded .html files, CSS/JS animations, Canvas scenes, and Web SFX audio into real H.264 MP4 videos up to 5 minutes long.",
    points: ["Defaults to Reels (9:16), plus 16:9, 1:1 & Custom Crop", "Audio On / Off capture + works in background tabs", "Zero website storage — streams & downloads straight to device"],
    tags: ["HTML to MP4", "Reels / 9:16", "Up to 5 min"],
  },
  {
    slug: "meta-ads-image-cropper", name: "Meta Ads 3-Size Cropper", topic: "Planning", icon: Crop, visual: "meta-crop",
    summary: "Crop and preview one creative across all 3 Meta Ads placements (1:1 Feed, 4:5 Portrait, 9:16 Reels) or custom dimensions with auto color-matched backgrounds.",
    points: ["Live 1:1, 4:5, 9:16 & Custom Size framing + safe zones", "Auto-samples edge colors for seamless background fill", "Save single images or download all 3 in one .ZIP"],
    tags: ["Meta Ads", "1:1 / 4:5 / 9:16", "Auto-Fill"],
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

/* ---- compact CSS/SVG previews, tuned for mobile and desktop ---- */
const bar = (w: string, c = "bg-white/25") => <i className={`block h-1.5 sm:h-2 rounded-full ${c}`} style={{ width: w }} />;

function Visual({ kind }: { kind: Tool["visual"] }): ReactNode {
  if (kind === "redirect")
    return (
      <div className="space-y-1.5 sm:space-y-2">
        {[["/old-services", "/services"], ["/blog/2019/post", "/blog/new-post"], ["/about-us.html", "/about"]].map(([a, b]) => (
          <div key={a} className="flex items-center gap-2 rounded-[4px] border border-white/10 bg-white/[.05] px-2.5 py-1.5 font-mono text-[10px] text-[#CFE2FF] sm:gap-3 sm:px-3 sm:py-2 sm:text-[11px]">
            <span className="min-w-0 flex-1 truncate text-white/60 line-through decoration-white/25">{a}</span>
            <ArrowRight size={12} className="shrink-0 text-[#4D8BFF]" aria-hidden="true" />
            <span className="min-w-0 flex-1 truncate text-white">{b}</span>
            <span className="font-semibold text-[#34D399]">301</span>
          </div>
        ))}
      </div>
    );
  if (kind === "serp")
    return (
      <div className="rounded-[6px] border border-white/10 bg-white p-3 text-left text-[#0B1F3B] sm:p-4">
        <div className="flex items-center justify-between text-[10px] text-slate-500">
          <span className="truncate">devntomsolutions.com › services</span>
          <span className="shrink-0 font-mono font-semibold text-emerald-700">492px</span>
        </div>
        <p className="mt-1 truncate text-xs font-semibold text-[#1a0dab] sm:text-sm">Custom Software &amp; Web Development</p>
        <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-600">
          Engineering fast Next.js websites, custom CRM portals, and technical SEO systems.
        </p>
      </div>
    );
  if (kind === "schema")
    return (
      <div className="rounded-[6px] border border-white/10 bg-[#02050B]/70 p-3 font-mono text-[10px] leading-relaxed text-[#9FD0FF] sm:p-4 sm:text-[11px]">
        <div className="mb-1.5 flex items-center justify-between text-[10px] text-[#34D399]">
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
      <div className="rounded-[6px] border border-white/10 bg-white/[.05] p-3 sm:p-4">
        <div className="mb-2.5 flex items-center gap-2 text-[10px] sm:mb-3 sm:text-[11px]">
          <span className="font-semibold text-[#7DB0FF]">Add VAT</span>
          <span className="text-white/30" aria-hidden="true">·</span>
          <span className="text-white/55">Remove VAT</span>
        </div>
        {[["Net", "62%", "bg-white/45"], ["VAT", "11%", "bg-[#4D8BFF]"], ["Gross", "73%", "bg-[#0A5CFF]"]].map(([l, w, c]) => (
          <div key={l} className="mt-2 flex items-center gap-2.5 text-[10px] text-white/65 sm:mt-2.5 sm:text-[11px]"><span className="w-9">{l}</span><span className="h-2 flex-1 rounded-full bg-white/[.07] sm:h-2.5">{bar(w, c)}</span></div>
        ))}
      </div>
    );
  if (kind === "cost")
    return (
      <div className="rounded-[6px] border border-white/10 bg-white/[.05] p-3 sm:p-4">
        {[["Pages & architecture", true], ["Online store", false], ["Blog & SEO", true]].map(([l, on]) => (
          <div key={String(l)} className="flex items-center justify-between py-1 text-[11px] text-white/75 sm:py-1.5 sm:text-[12px]"><span>{l}</span><span className={`relative h-3.5 w-7 rounded-full sm:h-4 sm:w-8 ${on ? "bg-[#0A5CFF]" : "bg-white/20"}`}><i className={`absolute top-0.5 h-2.5 w-2.5 rounded-full bg-white sm:h-3 sm:w-3 ${on ? "right-0.5" : "left-0.5"}`} /></span></div>
        ))}
        <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2 text-[10px] text-white/55 sm:text-[11px]"><span>Estimated range</span><span className="h-2 w-20 rounded-full bg-gradient-to-r from-[#0A5CFF] to-[#00B4FF] sm:w-24" /></div>
      </div>
    );
  if (kind === "roi")
    return (
      <div className="rounded-[6px] border border-white/10 bg-white/[.05] p-3 sm:p-4">
        <div className="mb-2 flex items-center justify-between text-[10px] text-[#CFE2FF] sm:mb-3 sm:text-[11px]">
          <span>Payback: <b className="text-[#34D399]">2.8 mo</b></span>
          <span className="font-mono font-semibold text-[#34D399]">+310% ROI</span>
        </div>
        <div className="grid h-12 grid-cols-8 items-end gap-1 sm:h-16 sm:gap-1.5">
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
      <div className="flex items-center gap-3 rounded-[6px] border border-white/10 bg-white/[.05] p-3 sm:gap-4 sm:p-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#10B981]/20 text-[#34D399] sm:h-11 sm:w-11">
          <FaWhatsapp size={20} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1 space-y-1 text-[10px] sm:text-[11px]">
          <p className="truncate font-mono text-white">wa.me/923256036838?text=Hi...</p>
          <p className="text-[#9FD0FF]">Pre-filled <span className="text-white/30">·</span> PNG &amp; SVG QR</p>
        </div>
      </div>
    );
  if (kind === "margin")
    return (
      <div className="rounded-[6px] border border-white/10 bg-white/[.05] p-3 sm:p-4">
        <div className="mb-2 flex items-center justify-between text-[10px] text-white/80 sm:mb-3 sm:text-[11px]">
          <span>Margin: <b className="text-[#34D399]">40%</b></span>
          <span>Markup: <b className="text-[#9FD0FF]">66.7%</b></span>
        </div>
        <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/10 sm:h-3">
          <span className="w-[52%] bg-white/45" />
          <span className="w-[35%] bg-[#34D399]" />
          <span className="w-[13%] bg-[#4D8BFF]" />
        </div>
        <div className="mt-2 flex justify-between text-[10px] text-white/55 sm:mt-2.5">
          <span>Cost</span>
          <span>Gross profit</span>
          <span>VAT / GST</span>
        </div>
      </div>
    );
  if (kind === "video")
    return (
      <div className="rounded-[6px] border border-white/10 bg-white/[.05] p-3 sm:p-4">
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-[#CFE2FF] sm:mb-2.5">
          <span>1080×1920 · 30fps</span>
          <span className="font-semibold text-[#34D399]">.MP4 · Audio</span>
        </div>
        <div className="rounded-[4px] border border-white/15 bg-[#02050B]/80 px-2.5 py-2 font-mono text-[10px] text-[#9FD0FF] sm:px-3 sm:text-[11px]">
          <div className="text-white/55">{`<canvas id="orbit">`}</div>
          <div className="pl-3 text-white">{`<h2>Connected Systems</h2>`}</div>
        </div>
        <div className="mt-2 flex items-center gap-2 sm:mt-2.5">
          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
            <span className="block h-full w-2/3 rounded-full bg-gradient-to-r from-[#0A5CFF] to-[#34D399]" />
          </span>
          <span className="font-mono text-[10px] text-white/70">03.3s / 05.0s</span>
        </div>
      </div>
    );
  if (kind === "meta-crop")
    return (
      <div className="rounded-[6px] border border-white/10 bg-white/[.05] p-3 sm:p-4">
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-[#CFE2FF] sm:mb-2.5">
          <span>3 Meta Sizes + Custom</span>
          <span className="font-semibold text-[#34D399]">Auto-Fill</span>
        </div>
        <div className="grid grid-cols-3 items-end gap-2">
          {[
            ["1:1", "h-10"],
            ["4:5", "h-12"],
            ["9:16", "h-14"],
          ].map(([ratio, hCls]) => (
            <div key={ratio} className="flex flex-col items-center gap-1">
              <div className={`flex w-full ${hCls} items-center justify-center rounded-[4px] border border-[#38BDF8]/45 bg-gradient-to-b from-[#0F2942] to-[#0A192F] p-1`}>
                <span className="h-4 w-full rounded-[2px] bg-[#38BDF8]/35" />
              </div>
              <span className="font-mono text-[9px] text-white/75">{ratio}</span>
            </div>
          ))}
        </div>
      </div>
    );
  const cells = [1,1,1,0,1,0,1,1,1, 1,0,1,0,0,1,1,0,1, 1,1,1,0,1,1,1,1,1, 0,0,0,0,1,0,0,0,0, 1,0,1,1,0,1,0,1,1, 0,1,0,0,1,1,0,0,1, 1,1,1,0,0,1,1,0,1, 1,0,1,0,1,0,0,1,0, 1,1,1,0,1,1,1,0,1];
  return (
    <div className="flex items-center gap-3.5 sm:gap-4">
      <div className="grid shrink-0 grid-cols-9 gap-[2px] rounded-[6px] bg-white p-2 sm:gap-[3px] sm:p-2.5" aria-hidden="true">{cells.map((c, i) => <i key={i} className={`block h-2 w-2 rounded-[1px] sm:h-2.5 sm:w-2.5 sm:rounded-[2px] ${c ? "bg-[#0B1F3B]" : "bg-transparent"}`} />)}</div>
      <div className="min-w-0 flex-1 space-y-1 font-mono text-[10px] text-white/65 sm:space-y-1.5 sm:text-[11px]">
        {["Seller name", "VAT number", "Timestamp", "Total & VAT"].map((l) => <div key={l} className="flex items-center gap-1.5"><Check size={11} className="shrink-0 text-[#34D399]" aria-hidden="true" />{l}</div>)}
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
          item: {
            "@type": "WebApplication",
            name: t.name,
            description: t.summary,
            url: `${BASE}/tools/${t.slug}`,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Any (web browser)",
            isAccessibleForFree: true,
            inLanguage: "en",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            publisher: { "@id": `${BASE}/#organization` },
          },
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
      <section className="relative isolate overflow-hidden rounded-b-[1.5rem] bg-[#030A17] px-4 pb-12 pt-24 text-white sm:rounded-b-[2.5rem] sm:px-6 sm:pb-16 sm:pt-28 md:rounded-b-[3.5rem] md:px-12 md:pb-24 md:pt-36">
        <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
          <div className="tl-aur absolute -left-[12%] -top-[22%] h-[60vw] max-h-[760px] w-[60vw] max-w-[760px] rounded-full bg-[#0052CC]/45 blur-[140px]" />
          <div className="tl-aur absolute -right-[10%] top-[6%] h-[44vw] max-h-[600px] w-[44vw] max-w-[600px] rounded-full bg-[#00B4FF]/25 blur-[130px]" style={{ animationDelay: "-8s", animationDuration: "26s" }} />
          <div className="tl-grid absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#030A17] to-transparent sm:h-40" />
        </div>
        <div className="mx-auto max-w-[1400px]">
          <nav aria-label="Breadcrumb" className="tl-up flex items-center gap-2 text-xs text-white/55 sm:text-sm">
            <Link href="/" className="transition hover:text-white">Home</Link><span aria-hidden="true">/</span><span className="text-white/85">Tools</span>
          </nav>
          <div className="tl-up mt-5 flex items-center gap-3 sm:mt-8" style={d(0.05)}><span className="h-px w-8 bg-[#00B4FF] sm:w-9" /><span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7DB0FF]">Tools</span></div>
          <h1 className={`${pop.className} mt-4 max-w-4xl text-balance text-[clamp(2rem,8vw,5.5rem)] font-extralight leading-[1.04] tracking-[-0.04em] sm:mt-6`}>
            <span className="tl-line" style={d(0.1)}><span>Small tools for</span></span>
            <span className="tl-line" style={d(0.22)}><span><b className="font-bold">big</b> <span className={`${pw.className} text-[0.6em] font-normal text-[#7DB0FF]`}>jobs</span></span></span>
          </h1>
          <p className="tl-up mt-4 max-w-xl text-sm font-light leading-relaxed text-white/75 sm:mt-6 sm:text-lg" style={d(0.35)}>Practical tools we built for ourselves and our clients: convert HTML animations to video, preview Google SERPs, generate JSON-LD schema, build WhatsApp QR links, model ROI, calculate VAT or margins, and migrate URLs cleanly.</p>
          <p className="tl-up mt-4 flex items-center gap-2.5 text-xs text-[#CFE2FF] sm:mt-6 sm:text-sm" style={d(0.45)}>{TOOLS.length} free tools<span aria-hidden="true" className="text-white/35">·</span>Built by Devntom Solutions</p>
        </div>
      </section>

      <div className="tl-wrap">
        {/* FILTER */}
        <section className="px-4 pt-8 sm:px-6 sm:pt-12 md:px-12 md:pt-16" aria-label="Filter tools">
          <fieldset className="mx-auto max-w-[1400px]">
            <legend className="sr-only">Filter by topic</legend>
            <div className="flex flex-wrap gap-2">
              {[{ id: "t-all", label: "All tools", n: TOOLS.length, checked: true }, ...TOPICS.map((t, i) => ({ id: `t-${i}`, label: t, n: TOOLS.filter((x) => x.topic === t).length, checked: false }))].map((p) => (
                <span key={p.id} className="contents">
                  <input type="radio" name="topic" id={p.id} defaultChecked={p.checked} className="peer sr-only" />
                  <label htmlFor={p.id} className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-[4px] border border-[#CFE2FF] bg-white px-3.5 py-1.5 text-xs font-medium text-[#0B1F3B] transition duration-200 hover:border-[#0A5CFF] peer-checked:border-[#0A5CFF] peer-checked:bg-[#0A5CFF] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#00B4FF] peer-focus-visible:ring-offset-2 sm:text-sm">{p.label}<span className="text-[11px] opacity-65 tabular-nums">{p.n}</span></label>
                </span>
              ))}
            </div>
          </fieldset>
        </section>

        {/* GRID */}
        <section className="px-4 py-6 sm:px-6 sm:py-10 md:px-12 md:py-14" aria-label="All tools">
          <ul className="mx-auto grid max-w-[1400px] grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
            {TOOLS.map((t, i) => {
              const Icon = t.icon;
              return (
                <li key={t.slug} data-topic={t.topic} className="tl-item tl-up" style={d(0.06 + (i % 6) * 0.05)}>
                  <Link href={`/tools/${t.slug}`} className={`group flex h-full flex-col overflow-hidden rounded-[10px] border border-white/10 bg-[#071A33] text-white shadow-[0_14px_40px_rgba(7,26,51,.12)] transition duration-300 hover:-translate-y-1 hover:border-[#00B4FF]/40 ${ring}`}>
                    <div className="relative overflow-hidden border-b border-white/10 p-3.5 sm:p-5">
                      <span aria-hidden="true" className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-[#0A5CFF]/30 blur-[60px] transition-opacity duration-500 group-hover:opacity-100" />
                      <div className="relative flex min-h-[104px] flex-col justify-center sm:min-h-[138px]" aria-hidden="true"><Visual kind={t.visual} /></div>
                    </div>
                    <div className="flex flex-1 flex-col p-4 sm:p-5 md:p-6">
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex h-9 w-9 items-center justify-center rounded-[6px] border border-white/15 bg-white/[.05] text-[#7DB0FF] sm:h-10 sm:w-10"><Icon size={18} strokeWidth={1.7} aria-hidden="true" /></span>
                        <span className="text-[11px] font-medium text-[#9FD0FF]">{t.topic}</span>
                      </div>
                      <h2 className={`${pop.className} mt-3 text-lg font-semibold tracking-[-0.02em] sm:mt-4 sm:text-xl`}>{t.name}</h2>
                      <p className="mt-1.5 text-[13px] font-light leading-relaxed text-[#B8C9DE] sm:mt-2 sm:text-sm">{t.summary}</p>
                      <ul className="mt-3 space-y-1.5 text-xs text-[#CFE2FF] sm:mt-4 sm:text-[13px]">{t.points.map((p) => <li key={p} className="flex items-start gap-2"><Check size={13} className="mt-0.5 shrink-0 text-[#34D399]" aria-hidden="true" />{p}</li>)}</ul>
                      <p className="mt-3.5 text-[11px] text-[#9FB1C7]">
                        {t.tags.join(" · ")}
                      </p>
                      <span className="mt-auto inline-flex w-fit items-center gap-2 pt-4 text-xs font-medium text-white sm:pt-5 sm:text-sm">Open the tool <span className="flex h-7 w-7 items-center justify-center rounded-[4px] bg-[#0A5CFF] transition group-hover:bg-white group-hover:text-[#0B1F3B] sm:h-8 sm:w-8"><ArrowUpRight size={15} aria-hidden="true" /></span></span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <section className="bg-white px-4 pt-10 sm:px-6 sm:pt-12 md:px-12" aria-label="Browser privacy and related guides">
        <div className="mx-auto grid max-w-[1400px] gap-6 lg:grid-cols-12">
          <div data-aeo-summary="true" className="rounded-[10px] border border-[#CFE2FF] bg-[#F5F9FF] p-5 sm:p-6 lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0047AB]">Built for speed &amp; privacy</p>
            <h2 className={`${pop.className} mt-2 text-xl font-bold tracking-tight text-[#0B1F3B] sm:text-2xl`}>
              Every tool runs inside your browser with zero uploads
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#3B4A63] sm:text-base">
              We built these eleven utilities for real agency and engineering work across Pakistan, Saudi Arabia, and the UK. Your URLs, ad creatives, invoices, ZATCA tax numbers, and HTML animation files stay on your device—no sign-ups, paywalls, or server storage.
            </p>
          </div>
          <div className="rounded-[10px] border border-[#DCE8F7] bg-white p-5 sm:p-6 lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0047AB]">Companion reading</p>
            <ul className="mt-3 space-y-2.5 text-sm">
              {[
                ["/blog/html-css-animations-to-mp4-video-without-screen-recording", "Turn HTML & CSS animations into MP4 Reels"],
                ["/blog/technical-seo-website-migration-guide", "Website migration SEO & 301 redirect guide"],
                ["/blog/zatca-e-invoicing-qr-codes-explained", "ZATCA TLV Base64 e-invoicing explained"],
                ["/blog/how-to-calculate-website-and-automation-roi", "How to calculate website & AI automation ROI"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="inline-flex items-center gap-1.5 font-medium text-[#0047AB] hover:underline">
                    <ArrowRight size={13} className="shrink-0" aria-hidden="true" /> {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 md:px-12 md:py-20" aria-label="Frequently asked questions">
        <div className="mx-auto grid max-w-[1400px] gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className={`${pop.className} text-[clamp(1.75rem,3.6vw,3rem)] font-extralight leading-[1.08] tracking-[-0.03em] text-[#0B1F3B]`}>
              Tool <b className="font-bold">questions</b>
            </h2>
          </div>
          <div className="lg:col-span-8">
            {toolFaqs.map(([q, a]) => (
              <details key={q} className="group border-t border-[#CBD8EE] last:border-b">
                <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left sm:gap-6 sm:py-5 ${ring} [&::-webkit-details-marker]:hidden`}>
                  <span className={`${pop.className} text-base font-semibold text-[#0B1F3B] sm:text-lg md:text-xl`}>{q}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#8FB0E8] text-[#0047AB] transition group-open:rotate-45 group-open:border-[#0047AB] group-open:bg-[#0047AB] group-open:text-white sm:h-9 sm:w-9">
                    <Plus size={16} aria-hidden="true" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-5 text-sm font-light leading-relaxed text-[#3B4A63] sm:text-base">{a}</p>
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
