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
  title: "HTML to MP4 Video Converter – Free, Private, Local Browser Studio",
  description:
    "Turn any .html file, CSS animation, Canvas graphic, or inline JavaScript into a sharp H.264 MP4 video right in your browser. Saves drafts and finished clips on your own device with presets for Reels (9:16), Landscape (16:9), Square (1:1), and Custom Crop.",
  keywords: [
    "HTML to MP4 converter",
    "convert HTML file to MP4 online",
    "HTML CSS JS to video",
    "CSS animation to MP4 Reels",
    "HTML Canvas to MP4 exporter",
    "private browser HTML to video converter",
    "local device video converter",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "HTML to MP4 Video Converter | Devntom Solutions",
    description:
      "Convert .html files with CSS, JavaScript, and Canvas into downloadable H.264 MP4 clips for Reels, YouTube, and LinkedIn—processed and saved strictly on your own device.",
    url: URL,
    siteName: "Devntom Solutions",
    type: "website",
    images: [{ url: "/og-tools.png", width: 1200, height: 630, alt: "Devntom Solutions HTML to MP4 Video Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "HTML to MP4 Video Studio | Devntom Solutions",
    description:
      "Convert HTML, CSS, and JavaScript animations into sharp MP4 videos locally on your device. Includes Reels, Landscape, Square, and interactive crop.",
    images: ["/og-tools.png"],
  },
};

const faqs = [
  {
    q: "Are my HTML files or exported videos uploaded to any server?",
    a: "No. Everything runs inside your own browser tab. Your code, auto-saved drafts, and exported MP4 files stay on your phone or computer using local device storage (localStorage for settings/drafts and IndexedDB for finished video clips), so nothing ever leaves your device.",
  },
  {
    q: "How does local device storage work when I refresh or come back later?",
    a: "As you edit code, upload an .html file, adjust crop coordinates, or tweak duration and frame rate, your workspace auto-saves locally on your device. Whenever you export a video, it is also saved into the 'Saved on this device' library below the player so you can preview, re-download, restore its exact project snapshot, or delete it anytime.",
  },
  {
    q: "Does this converter support JavaScript, HTML5 Canvas, and CSS libraries inside an .html file?",
    a: "Yes. Unlike basic screenshot tools that freeze static markup, the studio executes your uploaded HTML inside a live sandboxed iframe. Inline <script> code, requestAnimationFrame loops, counters, 2D Canvas / WebGL drawings, CSS @keyframes, Google Fonts, and CDN stylesheets like Tailwind all run along a frame-accurate clock.",
  },
  {
    q: "Why should I convert HTML directly instead of screen-recording my browser?",
    a: "Screen recorders drop frames whenever your laptop gets busy, capture messy browser chrome or cursor movements, and blur small typography. Stepping your HTML timeline frame-by-frame produces crisp 1080p or 9:16 video at exact 24, 30, or 60 FPS—even if each complex frame takes a moment to draw.",
  },
  {
    q: "Can I take a widescreen desktop HTML page and crop it cleanly into a vertical Reel?",
    a: "Yes. Set the HTML Layout Viewport to Desktop 1920×1080 (or Tablet / Mobile), pick Reels (9:16), Square (1:1), or Custom Crop, and drag the interactive crop frame right over the card, chart, or hero section you want to spotlight.",
  },
  {
    q: "What if an external image inside my HTML does not appear in the exported MP4?",
    a: "Browsers protect cross-origin pixel data during canvas capture. If an external image URL lacks permissive CORS headers, it may preview on screen yet get blocked from pixel export. Using inline SVGs, data URIs, or CORS-enabled image hosts ensures every graphic renders cleanly into the final MP4.",
  },
  {
    q: "How do I delete my saved drafts and exported clips from my device?",
    a: "Scroll to the 'Saved on this device' library directly under the converter preview. You can delete any individual render with one click or choose 'Clear device data' to wipe saved exports and reset your local draft cleanly.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${URL}#webpage`,
    url: URL,
    name: "HTML to MP4 Video Converter – Free, Private, Local Browser Studio",
    description:
      "Convert HTML, CSS, JavaScript, and Canvas files into downloadable H.264 MP4 videos right in your browser with local device storage and Reels, Landscape, Square, and Custom Crop presets.",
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
      className={`${studioSans.variable} ${studioMono.variable} overflow-x-clip bg-white font-[family-name:var(--font-studio-sans)] text-slate-900 [&_code]:font-[family-name:var(--font-studio-mono)] [&_.font-mono]:font-[family-name:var(--font-studio-mono)]`}
    >
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdScript(d) }} />
      ))}

      <section className="bg-[#050912] px-3 pb-10 pt-20 text-white sm:px-6 sm:pb-14 sm:pt-28 lg:pb-16">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-3 text-xs text-slate-400 sm:mb-4 sm:text-sm">
            <Link href="/" className="hover:text-sky-400">Home</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <Link href="/tools" className="hover:text-sky-400">Tools</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-slate-200">HTML to MP4 Studio</span>
          </nav>

          <div className="flex flex-col gap-2.5 md:flex-row md:items-end md:justify-between md:gap-4">
            <h1 className="max-w-2xl text-balance text-2xl font-extrabold tracking-[-0.03em] sm:text-4xl lg:text-5xl">
              HTML to MP4 <span className="text-sky-400">Video Studio</span>
            </h1>
            <p className="max-w-md text-xs leading-relaxed text-slate-300 sm:text-sm">
              Drop any <code className="text-sky-300">.html</code> file with CSS, JavaScript, Canvas, or audio SFX, frame Reels, Landscape, Square, or Custom Crop, and save crisp MP4s straight to your device.
            </p>
          </div>

          <div className="mt-4 sm:mt-8">
            <HtmlToVideoClient />
          </div>
        </div>
      </section>

      {/* Humanized Editorial Guide */}
      <section className="mx-auto max-w-5xl px-5 py-14 sm:py-16">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-sky-600">
            Why direct browser rendering matters
          </p>
          <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-[-0.025em] text-slate-900 sm:text-3xl">
            Stop screen-recording your browser just to share a clean UI animation
          </h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600">
            <p>
              If you have ever built an animated landing hero, a live counter dashboard, or an interactive HTML5 banner and tried recording it with a screen capture tool, you already know the headaches: stuttered frames whenever a background app spikes your CPU, fuzzy compressed text, accidental mouse cursors, and cropped desktop ratios that look awkward on phones.
            </p>
            <p>
              This HTML to MP4 converter skips screen recording completely. Instead, it loads your HTML, CSS, JavaScript, and Canvas elements inside a live browser sandbox and steps the animation clock one frame at a time. Because every frame finishes painting before it is written into the video stream, a 60 FPS motion clip comes out buttery smooth even on modest hardware—and your files never leave your computer or phone.
            </p>
          </div>
        </div>

        {/* 3 Plain-English Steps */}
        <div className="mt-10">
          <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            How to convert an HTML file to MP4 in three quick steps
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            {[
              {
                step: "01",
                title: "Upload or paste your code",
                body: "Drop an .html file into the top uploader or click Edit HTML / CSS / JS to paste snippets directly. External CDN stylesheets, Google Fonts, inline scripts, and Canvas tags stay intact.",
              },
              {
                step: "02",
                title: "Pick a size & drag to crop",
                body: "Choose Reels (9:16), Landscape (16:9), Square (1:1), or Custom Crop. Want just one card from a full desktop layout? Set Layout to 1920×1080 and drag the live crop box around it.",
              },
              {
                step: "03",
                title: "Export & keep on your device",
                body: "Hit Create MP4 Video to encode standard H.264 video right in your browser. Every render is saved locally in your device library so you can preview, download, or revisit it anytime.",
              },
            ].map((item) => (
              <div key={item.step} className="rounded-lg border border-slate-200 bg-white p-6">
                <span className="font-mono text-xs font-bold tracking-wider text-sky-600 tabular-nums">
                  STEP {item.step}
                </span>
                <h3 className="mt-2 text-base font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* What Works Inside Uploaded HTML + Local Device Privacy */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-6 sm:p-7">
            <h2 className="text-lg font-bold text-slate-900">
              What works inside your HTML file
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Real product demos rarely rely on plain HTML alone. The studio sandbox runs modern web code so interactive scenes translate faithfully into video:
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
              <li className="flex gap-2.5">
                <span className="font-mono text-sky-600" aria-hidden="true">—</span>
                <span><strong>CSS animations &amp; typography:</strong> <code className="text-slate-900">@keyframes</code>, transitions, custom gradients, Flexbox/Grid, and imported Google Fonts.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-sky-600" aria-hidden="true">—</span>
                <span><strong>JavaScript &amp; requestAnimationFrame:</strong> Scripted timelines, animated counters, particle effects, and staggered UI reveals driven by frame-accurate virtual time.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-sky-600" aria-hidden="true">—</span>
                <span><strong>HTML5 Canvas &amp; WebGL:</strong> 2D Canvas charts, generative art, shader canvases, and inline SVG icons rendered cleanly onto the final MP4 frame.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-sky-600" aria-hidden="true">—</span>
                <span><strong>Tailwind &amp; CDN head tags:</strong> Scripts and stylesheets inside your document <code className="text-slate-900">&lt;head&gt;</code> load right inside the live preview frame.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-6 sm:p-7">
            <h2 className="text-lg font-bold text-slate-900">
              Private local storage on your own device
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Client mockups, unreleased product launches, and internal dashboards often contain sensitive copy. Nothing you upload here is transmitted to an external rendering server.
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
              <li className="flex gap-2.5">
                <span className="font-mono text-emerald-600" aria-hidden="true">—</span>
                <span><strong>Automatic draft recovery:</strong> Your code, format choice, crop coordinates, and export settings auto-save to browser <code className="text-slate-900">localStorage</code> so refreshing never wipes your work.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-emerald-600" aria-hidden="true">—</span>
                <span><strong>On-device video history:</strong> Finished MP4 clips and thumbnails are stored inside your browser&apos;s <code className="text-slate-900">IndexedDB</code> under &ldquo;Saved on this device&rdquo; for quick re-downloads.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-emerald-600" aria-hidden="true">—</span>
                <span><strong>One-click snapshot restore:</strong> Click <em>Edit</em> on any past render to reload the exact HTML, CSS, JavaScript, and crop settings used to create it.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-emerald-600" aria-hidden="true">—</span>
                <span><strong>Full control:</strong> Delete single exports or wipe local browser data anytime from the library bar.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Presets Table */}
        <div className="mt-12 overflow-hidden rounded-lg border border-slate-200">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
            <h2 className="text-base font-bold text-slate-900">Recommended Export Sizes &amp; Bitrates</h2>
            <p className="mt-0.5 text-xs text-slate-600">
              Pick a preset in Quick Setup or switch to Custom Crop for exact pixel dimensions.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-white text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-3.5 font-semibold">Format</th>
                  <th className="px-6 py-3.5 font-semibold">Dimensions</th>
                  <th className="px-6 py-3.5 font-semibold">Aspect</th>
                  <th className="px-6 py-3.5 font-semibold">Best Used For</th>
                  <th className="px-6 py-3.5 font-semibold">Bitrate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
                <tr>
                  <td className="px-6 py-3.5 font-medium text-slate-900">Reels / Vertical</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">1080×1920</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">9:16</td>
                  <td className="px-6 py-3.5 text-slate-600">Instagram Reels, TikTok, YouTube Shorts</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">8–10 Mbps</td>
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium text-slate-900">Landscape / HD</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">1920×1080 / 1280×720</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">16:9</td>
                  <td className="px-6 py-3.5 text-slate-600">YouTube, pitch decks, product landing pages</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">8–12 Mbps</td>
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium text-slate-900">Square Feed</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">1080×1080</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">1:1</td>
                  <td className="px-6 py-3.5 text-slate-600">LinkedIn posts, X/Twitter, SaaS changelogs</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">6–8 Mbps</td>
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium text-slate-900">Custom Crop</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">240–2560 px (even)</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">Freeform</td>
                  <td className="px-6 py-3.5 text-slate-600">UI cards, interactive widgets, email headers</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">2–16 Mbps</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-14 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Frequently asked questions
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Practical answers on local device storage, JavaScript playback, cropping, and MP4 encoding.
          </p>
          <div className="mt-6 space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-lg border border-slate-200 bg-white p-5">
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
