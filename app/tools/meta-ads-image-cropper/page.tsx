import type { Metadata } from "next";
import Link from "next/link";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import MetaAdsCropperClient from "./MetaAdsCropperClient";
import ConversionFunnel from "@/components/ConversionFunnel";
import RelatedToolsAndGuides from "../RelatedToolsAndGuides";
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

const URL = "https://www.devntomsolutions.com/tools/meta-ads-image-cropper";

export const metadata: Metadata = {
  title: "Meta Ads Image Cropper (3 Sizes)",
  description:
    "Resize and crop images for all 3 Meta Ads sizes (1:1 Feed, 4:5 Portrait, 9:16 Reels) plus custom sizes with auto-matched color fills in your browser.",
  keywords: [
    "Meta Ads image cropper",
    "Facebook Instagram ad size cropper",
    "1:1 4:5 9:16 ad image resizer",
    "auto background color match image resizer",
    "Instagram Reels safe zone image preview",
    "Meta Ads 1080x1350 cropper free",
    "resize landscape image for Meta Reels without cropping text",
  ],
  alternates: { canonical: URL },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    title: "Meta Ads Image Cropper — 1:1, 4:5, 9:16 & Custom | Devntom Solutions",
    description:
      "Preview and crop ad creatives for Meta Feed Square (1:1), Mobile Portrait (4:5), Stories & Reels (9:16), or custom pixels with automatic matching color backgrounds.",
    url: URL,
    siteName: "Devntom Solutions",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-tools.png", width: 1200, height: 630, alt: "Devntom Solutions Meta Ads Image Cropper" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@DevntomS18433",
    title: "Meta Ads Image Cropper (3 Sizes + Auto-Fill) | Devntom Solutions",
    description:
      "Crop and preview Meta Ads creatives for 1:1, 4:5, and 9:16 placements with smart auto-matched backgrounds and ZIP export.",
    images: ["/og-tools.png"],
  },
};

const faqs = [
  {
    q: "Are my uploaded ad images saved into website storage or sent to a server?",
    a: "No. Your image loads strictly into your active browser tab's memory via local object URLs and <canvas>. We do not upload your creatives to any backend and we do not write anything into localStorage, sessionStorage, or IndexedDB.",
  },
  {
    q: "How does automatic matching background color fill work?",
    a: "When you load an image, the cropper samples pixels around the outer border and top/bottom edges in under two milliseconds. Using Auto Edge or Auto Gradient fills extra space (for example, turning a 16:9 product banner into a 9:16 Story) using the exact matching backdrop tone instead of harsh black or white bars.",
  },
  {
    q: "What are the 3 main Meta Ads image sizes included by default?",
    a: "The studio prepares Feed Square (1080×1080 / 1:1), Mobile Feed Portrait (1080×1350 / 4:5), and Stories & Reels (1080×1920 / 9:16) side by side, plus a Custom Size mode up to 4096×4096 px with quick 1200×628 Link Ad shortcuts.",
  },
  {
    q: "Why do Meta Stories and Reels have top and bottom safe zones?",
    a: "On Instagram and Facebook Stories/Reels, the top ~14% displays your account handle and progress bars while the bottom ~20% is covered by captions and the Call-to-Action button. Toggling Safe Zones helps you keep headlines and product details clearly visible inside the unobstructed center area.",
  },
  {
    q: "Can I customize each Meta placement differently and download all 3 together?",
    a: "Yes. You can adjust zoom, drag-to-pan position, padding, and corner radius independently for 1:1, 4:5, and 9:16 (or click Sync to match them), inspect all three together in Preview All 3 mode, and click All 3 Sizes (.ZIP) to download the ready-to-upload bundle in one tap.",
  },
  {
    q: "Should I upload JPG, PNG, or WEBP to Meta Ads Manager?",
    a: "JPG at 92% quality works fastest for photography and large ad sets because files stay lightweight while preserving sharp detail. Choose PNG when exporting flat typography, crisp UI screenshots, or vector illustrations where compression artifacts must be zero.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${URL}#webpage`,
    url: URL,
    name: "Meta Ads Image Cropper (3 Sizes + Custom Auto-Fill) | Devntom Solutions",
    description:
      "Crop and preview Meta Ads creatives for 1:1 Feed Square, 4:5 Feed Portrait, 9:16 Stories & Reels, and custom dimensions with automatic matching background colors right in your browser.",
    speakable: SPEAKABLE_SPEC,
    isPartOf: { "@id": "https://www.devntomsolutions.com/#website" },
    inLanguage: "en",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Meta Ads Image Cropper",
    url: URL,
    applicationCategory: "DesignApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript and HTML5 Canvas",
    isAccessibleForFree: true,
    inLanguage: "en",
    featureList: [
      "3 Meta Ads placements simultaneously: 1:1 (1080×1080), 4:5 (1080×1350), and 9:16 (1080×1920)",
      "Custom Size input (240–4096 px) including 1200×628 Meta Link Ad shortcut",
      "Automatic matching edge color fill, top-to-bottom gradient fill, ambient blur, and extracted palette swatches",
      "Interactive touch drag-to-pan, Stories/Reels safe-zone guides, Sponsored ad preview, and one-tap ZIP export",
    ],
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@id": "https://www.devntomsolutions.com/#organization" },
  },
  {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to crop one image for all 3 Meta Ads placements",
    step: [
      { "@type": "HowToStep", position: 1, name: "Upload your creative", text: "Select or drop any PNG, JPG, or WEBP graphic into the top uploader. Edge colors and a 4-swatch palette are detected automatically." },
      { "@type": "HowToStep", position: 2, name: "Preview & customize 1:1, 4:5, 9:16 or Custom", text: "Drag directly on the canvas to position your subject, switch between Fit + Auto-Fill or Fill Frame, toggle Stories/Reels safe zones, and tweak zoom or padding." },
      { "@type": "HowToStep", position: 3, name: "Export single creatives or a ZIP pack", text: "Choose JPG, PNG, or WEBP and save the active size or download all 3 Meta placement files bundled in a single ZIP archive." },
    ],
  },
  faqPageNode(faqs.map((f) => [f.q, f.a] as const), `${URL}#faq`),
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.devntomsolutions.com" },
      { "@type": "ListItem", position: 2, name: "Tools", item: "https://www.devntomsolutions.com/tools" },
      { "@type": "ListItem", position: 3, name: "Meta Ads Image Cropper", item: URL },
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
            <span className="text-slate-200">Meta Ads Image Cropper</span>
          </nav>

          <div className="flex flex-col gap-2.5 md:flex-row md:items-end md:justify-between md:gap-4">
            <h1 className="max-w-2xl text-balance text-2xl font-extrabold tracking-[-0.03em] sm:text-4xl lg:text-5xl">
              Meta Ads <span className="text-sky-400">3-Size Cropper</span>
            </h1>
            <p className="max-w-md text-xs leading-relaxed text-slate-300 sm:text-sm">
              Prepare crisp creatives for Meta <strong className="text-white">1:1 Feed</strong>, <strong className="text-white">4:5 Portrait</strong>, <strong className="text-white">9:16 Stories &amp; Reels</strong>, or custom sizes—with automatic border color matching, safe zones, and instant ZIP export.
            </p>
          </div>

          <div className="mt-4 sm:mt-8">
            <MetaAdsCropperClient />
          </div>
        </div>
      </section>

      {/* Humanized Practical Guide */}
      <section className="mx-auto max-w-5xl px-5 py-14 sm:py-16">
        <div data-aeo-summary="true" className="mb-10 rounded-xl border border-sky-200 bg-sky-50/60 p-5 sm:p-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-sky-700">Quick overview</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
            The Devntom Meta Ads Image Cropper formats one uploaded creative into Facebook and Instagram&apos;s three essential ad ratios—1:1 Feed Square (1080×1080), 4:5 Mobile Portrait (1080×1350), and 9:16 Stories &amp; Reels (1080×1920)—plus custom dimensions up to 4096px. It samples edge colors automatically to fill tall or square canvases seamlessly, previews Stories/Reels UI safe zones, and keeps zero data in website storage.
          </p>
        </div>

        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-sky-600">
            Built for media buyers &amp; founders
          </p>
          <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-[-0.025em] text-slate-900 sm:text-3xl">
            Stop letting Meta auto-crop slice headlines off your Stories and Reels ads
          </h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600">
            <p>
              Anyone who runs Advantage+ placements in Meta Ads Manager has seen what happens when you upload a single square or landscape graphic across every placement: Instagram Stories zooms into the center and clips your headline, or pads your creative with mismatched solid bars that scream &ldquo;low-effort ad&rdquo; to people thumbing through Reels.
            </p>
            <p>
              Designing separate canvases in heavy desktop software slows down every campaign test. Instead, upload your hero creative once here. The cropper reads the exact colors along the outer border and top/bottom edges of your image in milliseconds, then extends those tones naturally around 1:1, 4:5, and 9:16 canvases—giving you full-frame control, clean safe-zone previews, and ready-to-upload JPG, PNG, or WEBP exports straight from your phone or laptop.
            </p>
          </div>
        </div>

        {/* 3 Plain-English Steps */}
        <div className="mt-10">
          <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            Three fast steps from one image to all Meta placements
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            {[
              {
                step: "01",
                title: "Drop your creative",
                body: "Upload any PNG, JPG, WEBP, or SVG banner into the top card. The browser reads border colors and builds a 4-color swatch palette right away.",
              },
              {
                step: "02",
                title: "Pick Fit or Crop & Auto-Fill",
                body: "Switch between 1:1, 4:5, 9:16, or Custom Size. Drag directly on the canvas to frame your subject, choose Auto Edge or Auto Gradient fill, and verify safe zones.",
              },
              {
                step: "03",
                title: "Save single or 3-size ZIP",
                body: "Inspect all three placements side-by-side in Preview All 3 mode, then download a single ratio or grab all three Meta files in one .ZIP bundle.",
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

        {/* Two Highlight Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-6 sm:p-7">
            <h2 className="text-lg font-bold text-slate-900">
              How automatic color matching keeps ads cohesive
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Converting a horizontal 16:9 or square 1:1 graphic into a tall 9:16 Story always leaves top and bottom breathing room. Pick the fill style that blends best with your artwork:
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
              <li className="flex gap-2.5">
                <span className="font-mono text-sky-600" aria-hidden="true">—</span>
                <span><strong>Auto Edge Match:</strong> Samples pixels right along the perimeter of your image for solid-backdrop product graphics and studio shots.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-sky-600" aria-hidden="true">—</span>
                <span><strong>Auto Top-to-Bottom Gradient:</strong> Ideal for outdoor lifestyle scenes or lit backdrops where the top sky/wall tone differs from the floor tone.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-sky-600" aria-hidden="true">—</span>
                <span><strong>Soft Ambient Blur + Padding:</strong> Adds subtle rounded card margins floating cleanly over a softly diffused blur of the photo itself.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-sky-600" aria-hidden="true">—</span>
                <span><strong>Detected Swatches:</strong> Click any of the 4 auto-extracted dominant colors—or pick any exact brand hex—for instant high-contrast framing.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-6 sm:p-7">
            <h2 className="text-lg font-bold text-slate-900">
              Lightweight, mobile-first &amp; zero site storage
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Built like a fast pocket creative utility rather than a heavy cloud editor, so you can resize creatives right before launching an ad set without lag:
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
              <li className="flex gap-2.5">
                <span className="font-mono text-emerald-600" aria-hidden="true">—</span>
                <span><strong>Zero website storage footprint:</strong> No images or crops are stored in <code className="text-slate-900">localStorage</code> or <code className="text-slate-900">IndexedDB</code>. Closing the tab clears memory instantly.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-emerald-600" aria-hidden="true">—</span>
                <span><strong>On-demand full-res rendering:</strong> Live previews use lightweight scaled canvases for smooth 60 FPS finger dragging, rendering 1080px+ files only when you click export.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-emerald-600" aria-hidden="true">—</span>
                <span><strong>Touch-ready mobile workspace:</strong> Separated upload header, big tap targets, pinch-free numeric fields, and drag-on-canvas panning tuned for phones.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-emerald-600" aria-hidden="true">—</span>
                <span><strong>Ad Mockup &amp; Safe Zone toggles:</strong> Double-check Sponsored label alignment and Story CTA overlap before spending a single dollar of ad budget.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Meta Ads Placement Dimension Reference Table */}
        <div className="mt-12 overflow-hidden rounded-lg border border-slate-200">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
            <h2 className="text-base font-bold text-slate-900">Meta Ads Placement Size Cheat Sheet</h2>
            <p className="mt-0.5 text-xs text-slate-600">
              Recommended pixel sizes built into the cropper tabs for Instagram and Facebook campaigns.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-white text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-3.5 font-semibold">Placement Group</th>
                  <th className="px-6 py-3.5 font-semibold">Pixels</th>
                  <th className="px-6 py-3.5 font-semibold">Aspect Ratio</th>
                  <th className="px-6 py-3.5 font-semibold">Where Meta Runs It</th>
                  <th className="px-6 py-3.5 font-semibold">Safe Zone Tip</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
                <tr>
                  <td className="px-6 py-3.5 font-medium text-slate-900">Feed Square</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">1080×1080</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">1:1</td>
                  <td className="px-6 py-3.5 text-slate-600">FB/IG Feed, Carousels, Explore, Marketplace</td>
                  <td className="px-6 py-3.5 text-slate-600">Keep ~6% outer margin clean</td>
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium text-slate-900">Feed Portrait (Mobile Winner)</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">1080×1350</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">4:5</td>
                  <td className="px-6 py-3.5 text-slate-600">Mobile Instagram &amp; Facebook Feed (25% taller)</td>
                  <td className="px-6 py-3.5 text-slate-600">Best vertical screen real estate</td>
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium text-slate-900">Stories &amp; Reels</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">1080×1920</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">9:16</td>
                  <td className="px-6 py-3.5 text-slate-600">IG Reels, IG Stories, FB Stories &amp; Reels</td>
                  <td className="px-6 py-3.5 text-slate-600">Avoid top 14% &amp; bottom 20%</td>
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium text-slate-900">Custom / Link Ad</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">1200×628 / Custom</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums">1.91:1 / Any</td>
                  <td className="px-6 py-3.5 text-slate-600">Right column, Search, Audience Network, OG shares</td>
                  <td className="px-6 py-3.5 text-slate-600">Supports 240–4096 px outputs</td>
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
            Practical answers on auto-matched backgrounds, Meta safe zones, and local browser privacy.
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

      <RelatedToolsAndGuides
        tools={[
          { href: "/tools/html-to-video-converter", title: "HTML to MP4 Video Studio", description: "Need animated Reels or Story videos from HTML & CSS? Render 9:16 MP4 clips right in your browser." },
          { href: "/tools/whatsapp-link-qr-generator", title: "WhatsApp Link & QR Generator", description: "Pair Click-to-WhatsApp Meta ads with tracked pre-filled wa.me enquiry links." },
        ]}
        guides={[
          { href: "/blog/landing-page-conversion-checklist", title: "Landing page conversion checklist", description: "Make sure the destination page behind your Meta Ads converts mobile clicks into enquiries." },
          { href: "/blog/mobile-first-web-design-mistakes-that-cost-leads", title: "Mobile-first design mistakes that cost leads", description: "Fix the mobile layout friction that wastes paid social traffic after the ad click." },
        ]}
      />

      <ConversionFunnel
        eyebrow="Paid acquisition & landing systems"
        headingPrefix="Need ads and"
        headingAccent="high-converting"
        headingBold="pages?"
        description="Devntom Solutions builds fast Next.js landing pages, WhatsApp lead funnels, and full-funnel performance marketing systems built to turn paid Meta traffic into qualified pipeline."
        secondaryHref="/services/digital-marketing"
        secondaryLabel="Digital marketing"
      />
    </main>
  );
}
