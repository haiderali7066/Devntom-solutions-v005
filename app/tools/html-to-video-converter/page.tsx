import type { Metadata } from "next";
import Link from "next/link";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import HtmlToVideoClient from "./HtmlToVideoClient";
import ConversionFunnel from "@/components/ConversionFunnel";
import { SPEAKABLE_SPEC, faqPageNode, toJsonLdScript } from "@/lib/seo-schema";

const studioSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-studio-sans",
});

const studioMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-studio-mono",
});

const URL = "https://www.devntomsolutions.com/tools/html-to-video-converter";

export const metadata: Metadata = {
  title: "HTML to MP4 Video Converter – Reels, Landscape, Square & Custom Crop",
  description:
    "Convert uploaded .html files and CSS animations into real H.264 MP4 videos right in your browser. Mobile-first studio with Reels (9:16), Landscape (16:9), Square (1:1), and interactive custom cropping.",
  keywords: [
    "HTML to MP4 converter",
    "convert HTML file to MP4 online",
    "HTML CSS to Reels video",
    "CSS keyframe MP4 exporter",
    "browser HTML to video studio",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "HTML to MP4 Video Converter | Devntom Solutions",
    description:
      "Turn uploaded .html pages and CSS @keyframes into H.264 MP4 videos for Reels (9:16), Landscape (16:9), Square (1:1), or custom cropped frames locally in your browser.",
    url: URL,
    siteName: "Devntom Solutions",
    type: "website",
    images: [{ url: "/og-tools.png", width: 1200, height: 630, alt: "Devntom Solutions HTML to MP4 Video Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "HTML to MP4 Video Studio | Devntom Solutions",
    description: "Convert .html files and CSS animations into downloadable H.264 MP4 video with Reels, Landscape, Square, and Custom Crop.",
    images: ["/og-tools.png"],
  },
};

const faqs = [
  {
    q: "Does this converter run JavaScript, Canvas animations, and external CSS inside my HTML file?",
    a: "Yes. Uploaded or pasted HTML runs inside a live browser sandbox supporting CSS @keyframes, inline <script> JavaScript, requestAnimationFrame loops, HTML5 <canvas> / WebGL graphics, external stylesheets, and CDN libraries, stepped through a deterministic timeline clock for frame-accurate MP4 capture.",
  },
  {
    q: "How does it export an MP4 file locally without uploading anything?",
    a: "Each stepped DOM and Canvas frame is rasterized locally onto an offscreen HTML5 Canvas and encoded directly into a fast-start H.264 MP4 container via WebCodecs and mp4-muxer, with MediaRecorder fallback for older browsers.",
  },
  {
    q: "Can I upload a widescreen .html page and crop it to Reels or Square?",
    a: "Yes. Drop or upload any .html file, choose Desktop 1920×1080 as the HTML Layout Viewport if needed, pick Reels (9:16), Square (1:1), or Custom Crop, and drag the live crop box over the area you want exported.",
  },
  {
    q: "What video presets and frame rates are supported?",
    a: "Three primary presets—Reels (1080×1920 · 9:16), Landscape (1920×1080 or 1280×720 · 16:9), and Square (1080×1080 · 1:1)—plus custom dimensions from 240px to 2560px at 24, 30, or 60 FPS.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${URL}#webpage`,
    url: URL,
    name: "HTML to MP4 Video Converter – Reels, Landscape, Square & Custom Crop",
    description:
      "Browser-based HTML, CSS, and JavaScript to H.264 MP4 converter with mobile-first studio, Reels, Landscape, Square, and custom visual cropping.",
    speakable: SPEAKABLE_SPEC,
    isPartOf: { "@id": "https://www.devntomsolutions.com/#website" },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "HTML to MP4 Video Studio",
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
    <main
      id="main"
      className={`${studioSans.variable} ${studioMono.variable} bg-white font-[family-name:var(--font-studio-sans)] text-slate-900 [&_code]:font-[family-name:var(--font-studio-mono)] [&_.font-mono]:font-[family-name:var(--font-studio-mono)]`}
    >
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdScript(d) }} />
      ))}

      <section className="bg-[#050912] px-4 pb-14 pt-24 text-white sm:px-6 lg:pb-20 lg:pt-28">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-slate-400 sm:text-sm">
            <Link href="/" className="hover:text-sky-400">Home</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <Link href="/tools" className="hover:text-sky-400">Tools</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-slate-200">HTML to MP4 Studio</span>
          </nav>

          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h1 className="max-w-2xl text-balance text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl">
              HTML to MP4 <span className="text-sky-400">Video Studio</span>
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-slate-300">
              Upload any <code className="text-sky-300">.html</code> file with CSS, JavaScript, Canvas, or CDN libraries, frame Reels, Landscape, Square, or Custom Crop, and export H.264 MP4 locally.
            </p>
          </div>

          <div className="mt-6 sm:mt-8">
            <HtmlToVideoClient />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14 sm:py-16">
        <h2 className="text-balance text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Built for live HTML, CSS, JavaScript, Canvas, and custom-cropped MP4 exports
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {[
            [
              "01. Full HTML + CSS + JS engine",
              "Executes inline JavaScript, requestAnimationFrame loops, counters, charts, WebGL/2D Canvas graphics, CSS @keyframes, and CDN stylesheets inside a deterministic timeline.",
            ],
            [
              "02. True H.264 MP4 encoding",
              "Captures stepped live DOM frames onto Canvas and encodes fast-start MP4 files directly in your browser using WebCodecs + mp4-muxer, with MediaRecorder fallback.",
            ],
            [
              "03. Interactive viewport crop",
              "Lay out widescreen HTML pages at 1920×1080 and drag or resize the touch-friendly crop box to export crisp 9:16 Reels, 1:1 Square, or custom aspect MP4 clips.",
            ],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-slate-200 p-6">
              <h3 className="text-base font-bold text-slate-900">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
            <h3 className="text-base font-bold text-slate-900">Export Size &amp; Bitrate Presets</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-white text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-3.5 font-semibold">Format</th>
                  <th className="px-6 py-3.5 font-semibold">Dimensions</th>
                  <th className="px-6 py-3.5 font-semibold">Aspect</th>
                  <th className="px-6 py-3.5 font-semibold">Target Bitrate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
                <tr>
                  <td className="px-6 py-3.5 font-medium text-slate-900">Reels / TikTok / Shorts</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">1080×1920</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">9:16</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">8–10 Mbps</td>
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium text-slate-900">Landscape / YouTube / Web</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">1920×1080 / 1280×720</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">16:9</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">8–12 Mbps</td>
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium text-slate-900">Square Social Feed</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">1080×1080</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">1:1</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">6–8 Mbps</td>
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium text-slate-900">Custom Crop</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">240–2560 px (even)</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">Any</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">2–16 Mbps</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-14 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">HTML to MP4 studio FAQs</h2>
          <div className="mt-6 space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-5">
                <summary className="cursor-pointer list-none font-bold text-slate-900">{f.q}</summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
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
