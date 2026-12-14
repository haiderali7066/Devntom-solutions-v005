"use client";

import * as React from "react";
import Link from "next/link";
import { Poppins, Roboto, Playwrite_CA } from "next/font/google";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  Check,
  Cpu,
  Factory,
  GraduationCap,
  Landmark,
  Phone,
  Plus,
  ShoppingBag,
  Sprout,
  Stethoscope,
  Sun,
  Truck,
  UtensilsCrossed,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import type { LucideIcon } from "lucide-react";
import ConversionFunnel from "@/components/ConversionFunnel";
import type { IndustryPageData } from "../industries-data";
import type { Project } from "../../projects/ProjectsClient";

const pop = Poppins({ subsets: ["latin"], weight: ["200", "300", "400", "600", "700"], display: "swap" });
const rob = Roboto({ subsets: ["latin"], weight: ["300", "400", "500", "700"], display: "swap" });
const pw = Playwrite_CA({ weight: "400", display: "swap" });

const COBALT = "#0047AB";
const NAVY = "#0B1F3B";
const BLACK = "#02050B";

const wrap = "mx-auto w-full max-w-[1400px] px-6 md:px-12";
const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7BFF] focus-visible:ring-offset-2";
const ringDark = `${ring} focus-visible:ring-offset-[#0B1F3B]`;

const ICONS: Record<IndustryPageData["iconKey"], LucideIcon> = {
  healthcare: Stethoscope,
  retail: ShoppingBag,
  logistics: Truck,
  hospitality: UtensilsCrossed,
  education: GraduationCap,
  finance: Landmark,
  realestate: Building2,
  professional: Briefcase,
  manufacturing: Factory,
  energy: Sun,
  agriculture: Sprout,
  techai: Cpu,
};

const Acc = ({ children, dark = true }: { children: React.ReactNode; dark?: boolean }) => (
  <span className={`${pw.className} text-[.58em] font-normal tracking-normal ${dark ? "text-[#6EA1FF]" : "text-[#0047AB]"}`}>
    {children}
  </span>
);

function Photo({
  src,
  alt,
  className = "",
  eager = false,
}: {
  src?: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const [ok, setOk] = React.useState(true);
  if (!src || !ok) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setOk(false)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

export default function IndustryDetailClient({
  industry,
  relatedProjects,
  otherIndustries,
  geo,
}: {
  industry: IndustryPageData;
  relatedProjects: Project[];
  otherIndustries: { slug: string; name: string; heroImage: string; tagline: string }[];
  geo?: React.ReactNode;
}) {
  const Icon = ICONS[industry.iconKey];

  return (
    <main id="main" className={`${rob.className} overflow-x-clip bg-white text-[#0B1F3B]`}>
      {/* HERO */}
      <section
        className="relative isolate overflow-hidden text-white"
        aria-label={industry.name}
        style={{
          background: `radial-gradient(70% 60% at 76% 34%, ${COBALT}70 0%, transparent 65%), radial-gradient(50% 50% at 8% 90%, ${COBALT}33 0%, transparent 70%), linear-gradient(180deg, ${BLACK} 0%, ${NAVY} 100%)`,
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.15]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(110,161,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(110,161,255,.5) 1px,transparent 1px)",
            backgroundSize: "64px 64px",
            WebkitMaskImage: "radial-gradient(75% 75% at 70% 40%,#000,transparent)",
            maskImage: "radial-gradient(75% 75% at 70% 40%,#000,transparent)",
          }}
        />
        <div className={`${wrap} relative pb-20 pt-32 lg:pb-28 lg:pt-36`}>
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-[#B8C9DE]">
            <Link href="/" className={`transition hover:text-white ${ringDark}`}>Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/industries" className={`transition hover:text-white ${ringDark}`}>Industries</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white">{industry.shortName}</span>
          </nav>

          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <div className="inline-flex w-fit items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#93C5FD]">
                <span className="flex h-8 w-8 items-center justify-center rounded-[6px] bg-[#0047AB] text-white">
                  <Icon size={16} aria-hidden="true" />
                </span>
                <span>{industry.name}</span>
              </div>

              <h1
                className={`${pop.className} mt-6 text-balance text-[clamp(2.4rem,5.4vw,4.9rem)] font-extralight leading-[0.98] tracking-[-0.04em] [text-shadow:0_2px_40px_rgba(2,5,11,.5)]`}
              >
                <span className="block">{industry.h1Prefix}</span>
                <span className="block">
                  <Acc>{industry.h1Accent}</Acc> <b className="font-bold">{industry.h1Bold}</b>
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-lg font-light leading-relaxed text-[#DCE7FB]">
                {industry.intro}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href={`/contact?industry=${encodeURIComponent(industry.name)}#contact-form`}
                  className={`group inline-flex items-center gap-3 rounded-full bg-[#0047AB] px-8 py-4 text-sm font-medium text-white transition hover:bg-white hover:text-[#0B1F3B] ${ringDark}`}
                >
                  Scope your {industry.shortName.toLowerCase()} project
                  <ArrowRight size={16} className="transition group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <a
                  href="https://wa.me/923256036838"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-4 text-sm font-medium text-white transition hover:border-white hover:bg-white/10 ${ringDark}`}
                >
                  <FaWhatsapp size={16} className="text-[#34D399]" aria-hidden="true" />
                  WhatsApp us
                </a>
                <a
                  href="tel:+923256036838"
                  className={`inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-4 text-sm font-medium text-[#DCE7FB] transition hover:border-white hover:text-white ${ringDark}`}
                >
                  <Phone size={15} className="text-[#6EA1FF]" aria-hidden="true" />
                  0325 6036838
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                className="relative h-full min-h-[300px] overflow-hidden rounded-[10px] border border-white/15 shadow-[0_35px_90px_rgba(2,5,11,.55)] lg:min-h-[420px]"
                style={{ background: `linear-gradient(145deg, ${NAVY}, ${COBALT})` }}
              >
                <Photo src={industry.heroImage} alt={industry.heroImageAlt} eager className="absolute inset-0" />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#02050B]/85 via-[#02050B]/25 to-transparent"
                />
                <div className="absolute inset-x-6 bottom-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#93C5FD]">
                    Industry Focus
                  </p>
                  <p className={`${pop.className} mt-1.5 text-xl font-semibold leading-snug text-white`}>
                    {industry.tagline}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HUMAN STORY + VISUAL SHOWCASE */}
      <section className="bg-white py-20 md:py-28" aria-label="Sector reality and visual overview">
        <div className={wrap}>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0047AB]">
                Why generic templates miss the mark
              </p>
              <h2 className={`${pop.className} mt-3 text-balance text-[clamp(1.9rem,3.6vw,3rem)] font-extralight leading-[1.08] tracking-[-0.03em] text-[#0B1F3B]`}>
                {industry.humanStoryTitle}
              </h2>
              <div className="mt-7 space-y-5 text-lg font-light leading-relaxed text-[#3B4A63]">
                {industry.humanStoryParagraphs.map((para) => (
                  <p key={para.slice(0, 40)}>{para}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-2.5">
                {industry.services.map(([label, href]) => (
                  <Link
                    key={href}
                    href={href}
                    className={`inline-flex items-center gap-2 rounded-full border border-[#CBD8EE] bg-[#F4F8FE] px-5 py-2.5 text-sm font-medium text-[#0B1F3B] transition hover:border-[#0047AB] hover:bg-[#0047AB] hover:text-white ${ring}`}
                  >
                    {label}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
              {industry.gallery.map((photo) => (
                <figure
                  key={photo.src}
                  className="group overflow-hidden rounded-[8px] border border-[#CBD8EE] bg-[#F4F8FE]"
                >
                  <div
                    className="relative aspect-[4/3] overflow-hidden"
                    style={{ background: `linear-gradient(145deg, ${NAVY}, ${COBALT})` }}
                  >
                    <Photo
                      src={photo.src}
                      alt={photo.alt}
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="p-4 text-sm font-light leading-relaxed text-[#3B4A63]">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO PROOF FOR THIS INDUSTRY */}
      {relatedProjects.length > 0 && (
        <section className="bg-[#F4F8FE] py-20 md:py-28" aria-label="Relevant Devntom client builds">
          <div className={wrap}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0047AB]">
                  Shipped work
                </p>
                <h2 className={`${pop.className} mt-3 text-[clamp(1.9rem,3.6vw,3rem)] font-extralight leading-[1.08] tracking-[-0.03em] text-[#0B1F3B]`}>
                  Live builds in <b className="font-bold">{industry.shortName}</b>
                </h2>
              </div>
              <Link
                href="/projects"
                className={`inline-flex items-center gap-2 text-sm font-medium text-[#0047AB] underline underline-offset-4 ${ring}`}
              >
                Explore all 22 projects
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((project) => (
                <li key={project.slug}>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex h-full flex-col overflow-hidden rounded-[8px] border border-[#CBD8EE] bg-white transition hover:-translate-y-1 hover:border-[#0047AB] hover:shadow-[0_24px_60px_rgba(11,31,59,.1)] ${ring}`}
                  >
                    <div
                      className="relative aspect-[16/10] overflow-hidden"
                      style={{ background: `linear-gradient(140deg, ${NAVY}, ${COBALT})` }}
                    >
                      <Photo
                        src={project.image}
                        alt={`${project.title} — ${project.industry ?? project.category}`}
                        className="transition-transform duration-700 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#02050B]/70 via-transparent to-transparent"
                      />
                      <span className="absolute bottom-3 left-4 text-xs font-medium text-white/90">
                        {project.industry ?? project.category}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className={`${pop.className} flex items-center justify-between gap-2 text-xl font-semibold text-[#0B1F3B] group-hover:text-[#0047AB]`}>
                        {project.title}
                        <ArrowUpRight size={18} className="shrink-0 text-[#0047AB]" aria-hidden="true" />
                      </h3>
                      {project.summary && (
                        <p className="mt-2.5 flex-1 text-sm font-light leading-relaxed text-[#3B4A63]">
                          {project.summary}
                        </p>
                      )}
                      {project.tags?.length && (
                        <p className="mt-4 border-t border-[#E6EEF9] pt-3 text-xs text-[#5B6B84]">
                          {project.tags.join(" · ")}
                        </p>
                      )}
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* WHAT WE BUILD + BOTTLENECKS */}
      <section
        className="relative overflow-hidden py-20 text-white md:py-28"
        aria-label="Capabilities and solved bottlenecks"
        style={{ background: `linear-gradient(160deg, ${BLACK} 0%, ${NAVY} 55%, #0A2E66 100%)` }}
      >
        <div className={wrap}>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#93C5FD]">
                What we deliver
              </p>
              <h2 className={`${pop.className} mt-3 text-[clamp(1.9rem,3.6vw,3rem)] font-extralight leading-[1.08] tracking-[-0.03em]`}>
                Systems engineered for <b className="font-bold">{industry.shortName}</b>
              </h2>
              <ul className="mt-8 space-y-3.5">
                {industry.builds.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[#DCE7FB]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2F7BFF] text-white">
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span className="font-light leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#93C5FD]">
                Friction points we remove
              </p>
              <div className="mt-6 divide-y divide-white/15 border-y border-white/15">
                {industry.challenges.map(([problem, fix], idx) => (
                  <div key={problem} className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6">
                    <span className="font-mono text-xs text-[#6EA1FF] sm:col-span-1">
                      0{idx + 1}
                    </span>
                    <h3 className={`${pop.className} text-lg font-semibold text-white sm:col-span-5`}>
                      {problem}
                    </h3>
                    <p className="font-light leading-relaxed text-[#CFE2FF] sm:col-span-6">
                      {fix}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {geo}

      {/* FAQS */}
      <section className="bg-white py-20 md:py-28" aria-label="Frequently asked questions">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className={`${pop.className} text-[clamp(2rem,3.8vw,3.2rem)] font-extralight leading-[1.05] tracking-[-0.035em]`}>
                {industry.shortName} <b className="font-bold">questions</b>
              </h2>
              <p className="mt-5 max-w-xs font-light leading-relaxed text-[#3B4A63]">
                Straight answers on architecture, compliance, and rollout steps for teams in this sector.
              </p>
            </div>
          </div>
          <div className="lg:col-span-8">
            {industry.faqs.map((entry) => {
              const [q, a] = "q" in entry ? [entry.q, entry.a] : entry;
              return (
                <details key={q} className="group border-t border-[#CBD8EE] last:border-b">
                  <summary className={`flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left ${ring} [&::-webkit-details-marker]:hidden`}>
                    <span className={`${pop.className} text-lg font-semibold tracking-[-0.01em] text-[#0B1F3B] md:text-xl`}>
                      {q}
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#8FB0E8] text-[#0047AB] transition group-open:rotate-45 group-open:border-[#0047AB] group-open:bg-[#0047AB] group-open:text-white">
                      <Plus size={18} aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-6 font-light leading-relaxed text-[#3B4A63]">{a}</p>
                </details>
              );
            })}
          </div>
        </div>
      </section>

      {/* EXPLORE OTHER INDUSTRIES */}
      <section className="bg-[#F4F8FE] py-20 md:py-24" aria-label="Explore other industries">
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0047AB]">
                More sectors
              </p>
              <h2 className={`${pop.className} mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#0B1F3B] md:text-3xl`}>
                Other industries we engineer for
              </h2>
            </div>
            <Link
              href="/industries"
              className={`inline-flex items-center gap-2 text-sm font-medium text-[#0047AB] underline underline-offset-4 ${ring}`}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              All 12 industries
            </Link>
          </div>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {otherIndustries.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/industries/${item.slug}`}
                  className={`group flex h-full flex-col overflow-hidden rounded-[8px] border border-[#CBD8EE] bg-white transition hover:border-[#0047AB] ${ring}`}
                >
                  <div
                    className="relative aspect-[16/9] overflow-hidden"
                    style={{ background: `linear-gradient(145deg, ${NAVY}, ${COBALT})` }}
                  >
                    <Photo
                      src={item.heroImage}
                      alt={item.name}
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className={`${pop.className} flex items-center justify-between text-lg font-semibold text-[#0B1F3B] group-hover:text-[#0047AB]`}>
                      {item.name}
                      <ArrowRight size={16} aria-hidden="true" />
                    </h3>
                    <p className="mt-1.5 text-sm font-light leading-relaxed text-[#3B4A63]">
                      {item.tagline}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ConversionFunnel
        eyebrow={`${industry.shortName} growth`}
        headingPrefix={`Ready to upgrade your`}
        headingAccent={industry.shortName.toLowerCase()}
        headingBold="systems?"
        description={`Share your current workflow or website link. Within one business day we will reply with practical recommendations, timeline, and a fixed-scope quote tailored to ${industry.name}.`}
        secondaryHref="/projects"
        secondaryLabel="See full portfolio"
        contactHref={`/contact?industry=${encodeURIComponent(industry.name)}#contact-form`}
      />
    </main>
  );
}
