"use client";

import { useMemo, useState } from "react";
import { Code2, Copy, Download, Plus, Trash2 } from "lucide-react";

type SchemaType = "Organization" | "FAQPage" | "Service" | "Article" | "BreadcrumbList";

const inputCls =
  "mt-1 w-full rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-sm text-white placeholder-slate-400 outline-none focus:border-sky-400";

export default function SchemaGeneratorClient() {
  const [schemaType, setSchemaType] = useState<SchemaType>("FAQPage");
  const [copiedMode, setCopiedMode] = useState<"script" | "json" | null>(null);

  // Organization / LocalBusiness
  const [orgName, setOrgName] = useState("Devntom Solutions");
  const [orgUrl, setOrgUrl] = useState("https://www.devntomsolutions.com");
  const [orgLogo, setOrgLogo] = useState("https://www.devntomsolutions.com/logo.png");
  const [orgPhone, setOrgPhone] = useState("+92 325 6036838");
  const [orgEmail, setOrgEmail] = useState("info@devntomsolutions.com");
  const [orgCity, setOrgCity] = useState("Lahore");
  const [orgCountry, setOrgCountry] = useState("PK");

  // FAQPage
  const [faqs, setFaqs] = useState([
    {
      q: "How long does custom Next.js website development take?",
      a: "Focused corporate sites launch in 3 to 5 weeks, while custom multi-role portals or e-commerce builds ship in 6 to 10 weeks.",
    },
    {
      q: "Do we keep full source code and domain ownership?",
      a: "Yes. Every Git repository, design system, and hosting account stays under your company ownership from day one.",
    },
  ]);

  // Service
  const [svcName, setSvcName] = useState("Custom Software & CRM Development");
  const [svcDesc, setSvcDesc] = useState(
    "Full-stack custom CRM, ERP, and SaaS platforms engineered around your operations."
  );
  const [svcProvider, setSvcProvider] = useState("Devntom Solutions");
  const [svcUrl, setSvcUrl] = useState("https://www.devntomsolutions.com/services/custom-software-development");
  const [svcArea, setSvcArea] = useState("Pakistan, Saudi Arabia, United Kingdom");

  // Article
  const [artHeadline, setArtHeadline] = useState("How to Migrate a Business Website Without Losing SEO Rankings");
  const [artDesc, setArtDesc] = useState(
    "A practical pre-launch checklist covering 301 redirect maps, canonical alignment, and structured data validation."
  );
  const [artAuthor, setArtAuthor] = useState("Devntom Solutions Editorial");
  const [artDate, setArtDate] = useState("2026-10-15");
  const [artUrl, setArtUrl] = useState("https://www.devntomsolutions.com/blog/website-migration-seo-checklist");
  const [artImage, setArtImage] = useState("https://www.devntomsolutions.com/og.png");

  // BreadcrumbList
  const [crumbs, setCrumbs] = useState([
    { name: "Home", url: "https://www.devntomsolutions.com" },
    { name: "Services", url: "https://www.devntomsolutions.com/services" },
    { name: "SEO Optimization", url: "https://www.devntomsolutions.com/services/seo-optimization" },
  ]);

  const jsonObject = useMemo(() => {
    if (schemaType === "Organization") {
      return {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: orgName.trim(),
        url: orgUrl.trim(),
        logo: orgLogo.trim() || undefined,
        telephone: orgPhone.trim() || undefined,
        email: orgEmail.trim() || undefined,
        address: {
          "@type": "PostalAddress",
          addressLocality: orgCity.trim(),
          addressCountry: orgCountry.trim(),
        },
      };
    }
    if (schemaType === "FAQPage") {
      return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs
          .filter((f) => f.q.trim() && f.a.trim())
          .map((f) => ({
            "@type": "Question",
            name: f.q.trim(),
            acceptedAnswer: {
              "@type": "Answer",
              text: f.a.trim(),
            },
          })),
      };
    }
    if (schemaType === "Service") {
      return {
        "@context": "https://schema.org",
        "@type": "Service",
        name: svcName.trim(),
        description: svcDesc.trim(),
        url: svcUrl.trim(),
        provider: {
          "@type": "Organization",
          name: svcProvider.trim(),
        },
        areaServed: svcArea
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      };
    }
    if (schemaType === "Article") {
      return {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: artHeadline.trim(),
        description: artDesc.trim(),
        image: artImage.trim() || undefined,
        datePublished: artDate.trim(),
        mainEntityOfPage: artUrl.trim(),
        author: {
          "@type": "Organization",
          name: artAuthor.trim(),
        },
      };
    }
    return {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs
        .filter((c) => c.name.trim() && c.url.trim())
        .map((c, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: c.name.trim(),
          item: c.url.trim(),
        })),
    };
  }, [
    schemaType,
    orgName,
    orgUrl,
    orgLogo,
    orgPhone,
    orgEmail,
    orgCity,
    orgCountry,
    faqs,
    svcName,
    svcDesc,
    svcProvider,
    svcUrl,
    svcArea,
    artHeadline,
    artDesc,
    artAuthor,
    artDate,
    artUrl,
    artImage,
    crumbs,
  ]);

  const jsonPretty = useMemo(() => JSON.stringify(jsonObject, null, 2), [jsonObject]);
  const scriptTag = useMemo(
    () => `<script type="application/ld+json">\n${jsonPretty}\n</script>`,
    [jsonPretty]
  );

  const copy = async (mode: "script" | "json") => {
    await navigator.clipboard.writeText(mode === "script" ? scriptTag : jsonPretty);
    setCopiedMode(mode);
    setTimeout(() => setCopiedMode(null), 1600);
  };

  const downloadJson = () => {
    const blob = new Blob([jsonPretty], { type: "application/ld+json" });
    const u = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = u;
    a.download = `${schemaType.toLowerCase()}-schema.json`;
    a.click();
    URL.revokeObjectURL(u);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-8">
      {/* Schema Type Tabs */}
      <div className="mb-7 flex flex-wrap gap-2">
        {(["FAQPage", "Organization", "Service", "Article", "BreadcrumbList"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setSchemaType(t)}
            className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
              schemaType === t
                ? "bg-blue-600 text-white"
                : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Form Inputs */}
        <div className="space-y-4 lg:col-span-6">
          {schemaType === "Organization" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm text-slate-200 sm:col-span-2">
                Company / Business Name
                <input className={inputCls} value={orgName} onChange={(e) => setOrgName(e.target.value)} />
              </label>
              <label className="block text-sm text-slate-200">
                Website URL
                <input className={inputCls} value={orgUrl} onChange={(e) => setOrgUrl(e.target.value)} />
              </label>
              <label className="block text-sm text-slate-200">
                Logo URL
                <input className={inputCls} value={orgLogo} onChange={(e) => setOrgLogo(e.target.value)} />
              </label>
              <label className="block text-sm text-slate-200">
                Telephone
                <input className={inputCls} value={orgPhone} onChange={(e) => setOrgPhone(e.target.value)} />
              </label>
              <label className="block text-sm text-slate-200">
                Email
                <input className={inputCls} value={orgEmail} onChange={(e) => setOrgEmail(e.target.value)} />
              </label>
              <label className="block text-sm text-slate-200">
                City
                <input className={inputCls} value={orgCity} onChange={(e) => setOrgCity(e.target.value)} />
              </label>
              <label className="block text-sm text-slate-200">
                Country Code (ISO)
                <input className={inputCls} value={orgCountry} onChange={(e) => setOrgCountry(e.target.value)} />
              </label>
            </div>
          )}

          {schemaType === "FAQPage" && (
            <div className="space-y-4">
              {faqs.map((item, idx) => (
                <div key={idx} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="mb-2 flex items-center justify-between text-xs text-sky-300">
                    <span className="font-semibold">Question #{idx + 1}</span>
                    {faqs.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setFaqs(faqs.filter((_, i) => i !== idx))}
                        className="inline-flex items-center gap-1 text-rose-300 hover:text-rose-200"
                      >
                        <Trash2 size={13} aria-hidden="true" /> Remove
                      </button>
                    )}
                  </div>
                  <input
                    className={inputCls}
                    placeholder="Question..."
                    value={item.q}
                    onChange={(e) =>
                      setFaqs(faqs.map((f, i) => (i === idx ? { ...f, q: e.target.value } : f)))
                    }
                  />
                  <textarea
                    rows={2}
                    className={`${inputCls} mt-2`}
                    placeholder="Concise direct answer..."
                    value={item.a}
                    onChange={(e) =>
                      setFaqs(faqs.map((f, i) => (i === idx ? { ...f, a: e.target.value } : f)))
                    }
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={() => setFaqs([...faqs, { q: "", a: "" }])}
                className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-500/10 px-4 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-500/20"
              >
                <Plus size={14} aria-hidden="true" />
                Add FAQ row
              </button>
            </div>
          )}

          {schemaType === "Service" && (
            <div className="space-y-4">
              <label className="block text-sm text-slate-200">
                Service Name
                <input className={inputCls} value={svcName} onChange={(e) => setSvcName(e.target.value)} />
              </label>
              <label className="block text-sm text-slate-200">
                Description
                <textarea rows={3} className={inputCls} value={svcDesc} onChange={(e) => setSvcDesc(e.target.value)} />
              </label>
              <label className="block text-sm text-slate-200">
                Provider Organization
                <input className={inputCls} value={svcProvider} onChange={(e) => setSvcProvider(e.target.value)} />
              </label>
              <label className="block text-sm text-slate-200">
                Service URL
                <input className={inputCls} value={svcUrl} onChange={(e) => setSvcUrl(e.target.value)} />
              </label>
              <label className="block text-sm text-slate-200">
                Areas Served (comma separated)
                <input className={inputCls} value={svcArea} onChange={(e) => setSvcArea(e.target.value)} />
              </label>
            </div>
          )}

          {schemaType === "Article" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm text-slate-200 sm:col-span-2">
                Headline
                <input className={inputCls} value={artHeadline} onChange={(e) => setArtHeadline(e.target.value)} />
              </label>
              <label className="block text-sm text-slate-200 sm:col-span-2">
                Description
                <textarea rows={2} className={inputCls} value={artDesc} onChange={(e) => setArtDesc(e.target.value)} />
              </label>
              <label className="block text-sm text-slate-200">
                Author Name
                <input className={inputCls} value={artAuthor} onChange={(e) => setArtAuthor(e.target.value)} />
              </label>
              <label className="block text-sm text-slate-200">
                Publish Date
                <input type="date" className={inputCls} value={artDate} onChange={(e) => setArtDate(e.target.value)} />
              </label>
              <label className="block text-sm text-slate-200">
                Article URL
                <input className={inputCls} value={artUrl} onChange={(e) => setArtUrl(e.target.value)} />
              </label>
              <label className="block text-sm text-slate-200">
                Featured Image URL
                <input className={inputCls} value={artImage} onChange={(e) => setArtImage(e.target.value)} />
              </label>
            </div>
          )}

          {schemaType === "BreadcrumbList" && (
            <div className="space-y-3">
              {crumbs.map((c, idx) => (
                <div key={idx} className="grid gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 sm:grid-cols-12 sm:items-end">
                  <label className="block text-xs text-slate-300 sm:col-span-4">
                    Label #{idx + 1}
                    <input
                      className={inputCls}
                      value={c.name}
                      onChange={(e) =>
                        setCrumbs(crumbs.map((x, i) => (i === idx ? { ...x, name: e.target.value } : x)))
                      }
                    />
                  </label>
                  <label className="block text-xs text-slate-300 sm:col-span-7">
                    Full URL
                    <input
                      className={inputCls}
                      value={c.url}
                      onChange={(e) =>
                        setCrumbs(crumbs.map((x, i) => (i === idx ? { ...x, url: e.target.value } : x)))
                      }
                    />
                  </label>
                  <div className="flex justify-end sm:col-span-1">
                    {crumbs.length > 1 && (
                      <button
                        type="button"
                        aria-label="Remove breadcrumb"
                        onClick={() => setCrumbs(crumbs.filter((_, i) => i !== idx))}
                        className="rounded-lg p-2 text-rose-300 hover:bg-white/10"
                      >
                        <Trash2 size={15} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() => setCrumbs([...crumbs, { name: "", url: "" }])}
                className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-500/10 px-4 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-500/20"
              >
                <Plus size={14} aria-hidden="true" />
                Add breadcrumb level
              </button>
            </div>
          )}
        </div>

        {/* Live JSON-LD Output */}
        <div className="flex flex-col rounded-2xl border border-white/10 bg-[#02050B]/90 p-5 lg:col-span-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
              <Code2 size={14} aria-hidden="true" />
              JSON-LD Structured Data
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => copy("script")}
                className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-blue-500"
              >
                <Copy size={12} aria-hidden="true" />
                {copiedMode === "script" ? "Copied <script>!" : "Copy <script>"}
              </button>
              <button
                type="button"
                onClick={() => copy("json")}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                {copiedMode === "json" ? "Copied JSON!" : "Copy JSON"}
              </button>
              <button
                type="button"
                onClick={downloadJson}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                <Download size={12} aria-hidden="true" />
                .json
              </button>
            </div>
          </div>
          <pre className="max-h-[420px] flex-1 overflow-auto rounded-xl bg-black/40 p-4 font-mono text-xs leading-relaxed text-emerald-200">
            <code>{scriptTag}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
