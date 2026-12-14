import type { Metadata } from "next";
import Link from "next/link";
import HtmlToVideoClient from "./HtmlToVideoClient";
import ConversionFunnel from "@/components/ConversionFunnel";
import { SPEAKABLE_SPEC, faqPageNode, toJsonLdScript } from "@/lib/seo-schema";

const URL = "https://www.devntomsolutions.com/tools/html-to-video-converter";

export const metadata: Metadata = {
  title: "HTML to Video Converter – Free Online HTML & CSS Video Maker",
  description:
    "Convert HTML and CSS animations into downloadable WebM or MP4 videos right in your browser. Includes live canvas preview, timeline scrubber, 16:9/9:16/1:1 presets, FPS, and bitrate controls.",
  keywords: [
    "HTML to video converter",
    "convert HTML CSS to video online",
    "HTML animation to MP4 WebM",
    "CSS keyframe video recorder",
    "browser HTML to video studio",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "HTML to Video Converter – Free Online HTML & CSS Video Maker | Devntom Solutions",
    description:
      "Turn HTML markup and CSS @keyframes into 1080p, Reels (9:16), or Square videos locally in your browser with zero uploads.",
    url: URL,
    siteName: "Devntom Solutions",
    type: "website",
    images: [{ url: "/og-tools.png", width: 1200, height: 630, alt: "Devntom Solutions HTML to Video Converter" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "HTML to Video Converter | Devntom Solutions",
    description: "Preview and export HTML & CSS animations as downloadable WebM or MP4 video with full studio settings.",
    images: ["/og-tools.png"],
  },
};

const faqs = [
  {
    q: "How does this HTML to Video converter render animations without uploading files?",
    a: "Your HTML and CSS are normalized into strict XHTML inside an SVG foreignObject, drawn frame-by-frame onto an offscreen HTML5 Canvas at your selected FPS, and encoded locally with the browser's MediaRecorder API. No markup or video leaves your device.",
  },
  {
    q: "Which animation styles can I capture in my exported video?",
    a: "The studio automatically scrubs standard CSS @keyframes animations (using exact timeline timestamps) and injects --progress (0 to 1) and --time CSS custom properties, plus optional studio fade, zoom, or slide-up motion wrappers.",
  },
  {
    q: "Does it export MP4 or WebM video files?",
    a: "Chrome, Edge, and Firefox natively encode high-efficiency WebM (VP9 or VP8) and support H.264 MP4 where hardware-enabled, while Safari exports native MP4. Select Auto Best to pick the cleanest supported codec for your browser.",
  },
  {
    q: "Why do external third-party image URLs fail inside HTML-to-Canvas capture?",
    a: "Browser security blocks Canvas pixels from SVG foreignObject when referencing external assets without CORS headers or inline data URIs. For reliable exports, style visuals with CSS gradients, inline SVGs, system typography, or inline base64 data URIs.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${URL}#webpage`,
    url: URL,
    name: "HTML to Video Converter – Free Online HTML & CSS Video Maker",
    description:
      "Browser-based HTML and CSS to WebM/MP4 video converter with live preview, timeline scrubbing, aspect-ratio presets, bitrate slider, and studio motion controls.",
    speakable: SPEAKABLE_SPEC,
    isPartOf: { "@id": "https://www.devntomsolutions.com/#website" },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "HTML to Video Converter",
    url: URL,
    applicationCategory: "MultimediaApplication",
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
      { "@type": "ListItem", position: 3, name: "HTML to Video Converter", item: URL },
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
            <span className="text-slate-200">HTML to Video Converter</span>
          </nav>
          <h1 className="max-w-3xl text-4xl font-black tracking-[-0.03em] sm:text-6xl">
            HTML to Video <span className="text-sky-400">Studio</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300">
            Write or upload HTML and CSS, preview frame-accurate animations on a live timeline, adjust aspect ratio, FPS, bitrate, and motion wrappers, and download ready-to-publish video straight from your browser.
          </p>
          <div className="mt-10">
            <HtmlToVideoClient />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16">
        <h2 className="text-3xl font-black tracking-tight">How CSS animations &amp; <code className="rounded bg-slate-100 px-2 py-0.5 text-2xl font-bold text-[#0047AB]">--progress</code> map to video frames</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {[
            [
              "1. Scrubbed CSS @keyframes",
              "Any element using CSS animation names gets paused and offset at negative exact seconds per frame, keeping entrances and loops deterministic across 24, 30, or 60 FPS exports.",
            ],
            [
              "2. Dynamic --progress variable",
              "Use calc(var(--progress, 0.5) * 100%) in widths, transforms, or gradients to drive progress bars, counters, or wipes that finish smoothly at your chosen video duration.",
            ],
            [
              "3. Safe-area & motion layers",
              "Toggle the 8% safe-area grid when formatting 9:16 Reels or 4:5 social cards, and layer optional fade, slide-up, or Ken Burns zoom motion without editing your core template.",
            ],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
            <h3 className="text-lg font-bold text-slate-900">Recommended Export Presets by Channel</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-white text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-3.5 font-semibold">Channel</th>
                  <th className="px-6 py-3.5 font-semibold">Resolution</th>
                  <th className="px-6 py-3.5 font-semibold">FPS</th>
                  <th className="px-6 py-3.5 font-semibold">Bitrate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
                <tr>
                  <td className="px-6 py-3.5 font-medium text-slate-900">Website Hero / YouTube</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">1920×1080 (16:9)</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">30–60 fps</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">8–12 Mbps</td>
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium text-slate-900">Reels / TikTok / Shorts</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">1080×1920 (9:16)</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">30 fps</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">6–10 Mbps</td>
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium text-slate-900">LinkedIn / Instagram Feed</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">1080×1350 (4:5) or 1080×1080</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">30 fps</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">6–8 Mbps</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-black tracking-tight">HTML to Video converter FAQs</h2>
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
        eyebrow="Automated media & web systems"
        headingPrefix="Need automated"
        headingAccent="video & web"
        headingBold="pipelines?"
        description="Devntom Solutions engineers programmatic video generation workflows, interactive product demos, and high-converting Next.js web platforms tailored to your marketing stack."
        secondaryHref="/services/custom-software-development"
        secondaryLabel="Custom software"
      />
    </main>
  );
}
