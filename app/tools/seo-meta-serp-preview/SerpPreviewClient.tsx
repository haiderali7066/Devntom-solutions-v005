"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Globe, Monitor, RotateCcw, Smartphone, Sparkles } from "lucide-react";

const SAMPLE = {
  brand: "Devntom Solutions",
  title: "Custom Software & Next.js Web Development | Devntom Solutions",
  description:
    "Engineering fast Next.js websites, custom CRM/ERP software, AI automation, and technical SEO for growing teams in Lahore, Riyadh, and London.",
  url: "https://www.devntomsolutions.com/services/custom-software-development",
  keyword: "custom software",
};

const inputCls =
  "mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition focus:border-sky-400 focus:bg-white/[0.09]";

function approxPixelWidth(text: string, fontPx: number): number {
  let w = 0;
  for (const ch of text) {
    if ("ilI.,;:|!'` ".includes(ch)) w += fontPx * 0.3;
    else if ("mwMW@#%&".includes(ch)) w += fontPx * 0.88;
    else if (ch >= "A" && ch <= "Z") w += fontPx * 0.66;
    else w += fontPx * 0.54;
  }
  return Math.round(w);
}

function statusPill(px: number, minPx: number, maxPx: number) {
  if (px === 0) return { label: "Empty", cls: "bg-slate-700 text-slate-200" };
  if (px < minPx) return { label: "Short", cls: "bg-amber-500/20 text-amber-300" };
  if (px <= maxPx) return { label: "Optimal width", cls: "bg-emerald-500/20 text-emerald-300" };
  return { label: "May truncate", cls: "bg-rose-500/20 text-rose-300" };
}

export default function SerpPreviewClient() {
  const [brand, setBrand] = useState(SAMPLE.brand);
  const [title, setTitle] = useState(SAMPLE.title);
  const [description, setDescription] = useState(SAMPLE.description);
  const [url, setUrl] = useState(SAMPLE.url);
  const [keyword, setKeyword] = useState(SAMPLE.keyword);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [exportTab, setExportTab] = useState<"nextjs" | "html">("nextjs");
  const [copied, setCopied] = useState(false);

  const titlePx = useMemo(() => approxPixelWidth(title.trim(), 20), [title]);
  const descPx = useMemo(() => approxPixelWidth(description.trim(), 14), [description]);
  const titleState = statusPill(titlePx, 280, 580);
  const descState = statusPill(descPx, 480, 920);

  const parsedUrl = useMemo(() => {
    try {
      const normalized = /^https?:\/\//i.test(url.trim()) ? url.trim() : `https://${url.trim()}`;
      const u = new URL(normalized);
      const parts = u.pathname.split("/").filter(Boolean);
      return {
        origin: u.origin,
        host: u.hostname,
        crumbs: parts.length ? `${u.hostname} › ${parts.join(" › ")}` : u.hostname,
      };
    } catch {
      return {
        origin: "https://example.com",
        host: "example.com",
        crumbs: url.trim() || "example.com",
      };
    }
  }, [url]);

  const checks = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    const t = title.trim();
    const d = description.trim();
    return [
      { label: "Title length between 35–65 chars", ok: t.length >= 35 && t.length <= 65 },
      { label: "Title fits ~580px SERP limit", ok: titlePx > 0 && titlePx <= 580 },
      { label: "Meta description between 110–160 chars", ok: d.length >= 110 && d.length <= 160 },
      { label: "HTTPS canonical URL", ok: url.trim().toLowerCase().startsWith("https://") },
      ...(kw
        ? [
            { label: `Focus keyword "${keyword.trim()}" in title`, ok: t.toLowerCase().includes(kw) },
            { label: `Focus keyword "${keyword.trim()}" in description`, ok: d.toLowerCase().includes(kw) },
          ]
        : []),
    ];
  }, [title, description, url, keyword, titlePx]);

  const codeSnippet = useMemo(() => {
    const cleanTitle = title.trim().replace(/"/g, '\\"');
    const cleanDesc = description.trim().replace(/"/g, '\\"');
    const cleanUrl = url.trim() || "https://example.com";
    const cleanBrand = brand.trim() || parsedUrl.host;
    if (exportTab === "nextjs") {
      return `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "${cleanTitle}",
  description: "${cleanDesc}",
  alternates: { canonical: "${cleanUrl}" },
  openGraph: {
    title: "${cleanTitle}",
    description: "${cleanDesc}",
    url: "${cleanUrl}",
    siteName: "${cleanBrand}",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "${cleanTitle}",
    description: "${cleanDesc}",
  },
};`;
    }
    return `<title>${title.trim()}</title>
<meta name="description" content="${cleanDesc}" />
<link rel="canonical" href="${cleanUrl}" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="${cleanBrand}" />
<meta property="og:title" content="${cleanTitle}" />
<meta property="og:description" content="${cleanDesc}" />
<meta property="og:url" content="${cleanUrl}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${cleanTitle}" />
<meta name="twitter:description" content="${cleanDesc}" />`;
  }, [exportTab, title, description, url, brand, parsedUrl.host]);

  const copyCode = async () => {
    await navigator.clipboard.writeText(codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const resetSample = () => {
    setBrand(SAMPLE.brand);
    setTitle(SAMPLE.title);
    setDescription(SAMPLE.description);
    setUrl(SAMPLE.url);
    setKeyword(SAMPLE.keyword);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* LEFT: INPUTS */}
        <div className="space-y-4 lg:col-span-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-sky-300">
              1. Enter page metadata
            </h2>
            <button
              type="button"
              onClick={resetSample}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 hover:underline"
            >
              <RotateCcw size={13} aria-hidden="true" />
              Reset sample
            </button>
          </div>

          <label className="block text-sm text-slate-200">
            <span className="flex items-center justify-between">
              <span>Page title (&lt;title&gt;)</span>
              <span className="text-xs text-slate-400">
                {title.trim().length} chars · ~{titlePx}px / 580px
              </span>
            </span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={inputCls}
              placeholder="Primary Keyword & Value Proposition | Brand"
            />
            <span className="mt-2 flex items-center gap-2">
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                <span
                  className={`block h-full rounded-full transition-all ${
                    titlePx > 580 ? "bg-rose-400" : titlePx >= 280 ? "bg-emerald-400" : "bg-amber-400"
                  }`}
                  style={{ width: `${Math.min(100, Math.round((titlePx / 620) * 100))}%` }}
                />
              </span>
              <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${titleState.cls}`}>
                {titleState.label}
              </span>
            </span>
          </label>

          <label className="block text-sm text-slate-200">
            <span className="flex items-center justify-between">
              <span>Meta description</span>
              <span className="text-xs text-slate-400">
                {description.trim().length} chars · ~{descPx}px / 920px
              </span>
            </span>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={inputCls}
              placeholder="Write a clear summary with target market and CTA..."
            />
            <span className="mt-2 flex items-center gap-2">
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                <span
                  className={`block h-full rounded-full transition-all ${
                    descPx > 920 ? "bg-rose-400" : descPx >= 480 ? "bg-emerald-400" : "bg-amber-400"
                  }`}
                  style={{ width: `${Math.min(100, Math.round((descPx / 980) * 100))}%` }}
                />
              </span>
              <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${descState.cls}`}>
                {descState.label}
              </span>
            </span>
          </label>

          <label className="block text-sm text-slate-200">
            Canonical URL
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className={inputCls}
              placeholder="https://www.example.com/services/..."
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm text-slate-200">
              Site / brand name
              <input
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className={inputCls}
                placeholder="Your Company"
              />
            </label>
            <label className="block text-sm text-slate-200">
              Focus keyword (optional)
              <input
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className={inputCls}
                placeholder="e.g. custom software"
              />
            </label>
          </div>
        </div>

        {/* RIGHT: LIVE PREVIEW + EXPORT */}
        <div className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-sky-300">
              2. Live Google Search &amp; Open Graph preview
            </h2>
            <div className="inline-flex rounded-full border border-white/15 bg-white/5 p-1 text-xs">
              <button
                type="button"
                onClick={() => setDevice("desktop")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-medium transition ${
                  device === "desktop" ? "bg-blue-600 text-white" : "text-slate-300 hover:text-white"
                }`}
              >
                <Monitor size={13} aria-hidden="true" />
                Desktop
              </button>
              <button
                type="button"
                onClick={() => setDevice("mobile")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-medium transition ${
                  device === "mobile" ? "bg-blue-600 text-white" : "text-slate-300 hover:text-white"
                }`}
              >
                <Smartphone size={13} aria-hidden="true" />
                Mobile
              </button>
            </div>
          </div>

          {/* SERP Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-lg sm:p-6">
            <div className={device === "mobile" ? "mx-auto max-w-[360px]" : "max-w-[600px]"}>
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-blue-700">
                  <Globe size={14} aria-hidden="true" />
                </span>
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-sm font-medium text-slate-900">
                    {brand.trim() || parsedUrl.host}
                  </p>
                  <p className="truncate text-xs text-slate-500">{parsedUrl.crumbs}</p>
                </div>
              </div>
              <p
                className={`mt-2.5 font-normal leading-snug text-[#1a0dab] ${
                  device === "mobile" ? "line-clamp-2 text-lg" : "truncate text-xl"
                }`}
              >
                {title.trim() || "Your page title will appear here"}
              </p>
              <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#4d5156]">
                {description.trim() || "Add a meta description to preview how searchers read your snippet."}
              </p>
            </div>
          </div>

          {/* Checks + Code Export */}
          <div className="grid gap-4 md:grid-cols-12">
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4 md:col-span-5">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">
                <Sparkles size={13} aria-hidden="true" />
                SEO checks
              </p>
              <ul className="mt-3 space-y-2 text-xs">
                {checks.map((c) => (
                  <li key={c.label} className="flex items-start gap-2">
                    <span
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                        c.ok ? "bg-emerald-500/20 text-emerald-300" : "bg-amber-500/20 text-amber-300"
                      }`}
                    >
                      <Check size={10} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span className={c.ok ? "text-slate-200" : "text-amber-200"}>{c.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#02050B]/80 p-4 md:col-span-7">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <div className="inline-flex gap-1.5 text-xs">
                  {(["nextjs", "html"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setExportTab(t)}
                      className={`rounded-md px-2.5 py-1 font-medium transition ${
                        exportTab === t ? "bg-blue-600 text-white" : "bg-white/5 text-slate-300 hover:bg-white/10"
                      }`}
                    >
                      {t === "nextjs" ? "Next.js Metadata" : "HTML <meta>"}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={copyCode}
                  className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-3 py-1 text-xs font-semibold text-white transition hover:bg-white/20"
                >
                  <Copy size={12} aria-hidden="true" />
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
              <pre className="max-h-44 overflow-auto font-mono text-[11px] leading-relaxed text-sky-100">
                <code>{codeSnippet}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
