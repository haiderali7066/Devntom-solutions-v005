"use client";

import * as React from "react";
import Link from "next/link";
import { Poppins, Roboto, Playwrite_CA } from "next/font/google";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  Calendar,
  Check,
  Cpu,
  CreditCard,
  Factory,
  GraduationCap,
  Landmark,
  LayoutDashboard,
  Plug,
  Plus,
  ShoppingBag,
  Sprout,
  Stethoscope,
  Sun,
  Truck,
  UserCircle,
  UtensilsCrossed,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import ConversionFunnel from "@/components/ConversionFunnel";
import type { FaqItem } from "@/lib/seo-schema";
import { INDUSTRIES_DATA, type IndustryPageData } from "./industries-data";

const pop = Poppins({ subsets: ["latin"], weight: ["200", "300", "400", "600", "700"], display: "swap" });
const rob = Roboto({ subsets: ["latin"], weight: ["300", "400", "500", "700"], display: "swap" });
const pw = Playwrite_CA({ weight: "400", display: "swap" });

const COBALT = "#0047AB";
const NAVY = "#0B1F3B";
const BLACK = "#02050B";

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

const blocks: [LucideIcon, string, string][] = [
  [Calendar, "Booking and scheduling", "Appointments, reservations and reminders that sync with your calendar."],
  [CreditCard, "Payments and checkout", "Secure online payments, invoices and subscriptions."],
  [UserCircle, "Customer portals", "Logins where customers see orders, documents and history."],
  [LayoutDashboard, "Dashboards and reports", "Your numbers in one place, updated automatically."],
  [Workflow, "Workflow automation", "Routine tasks handled in the background, with a human in the loop."],
  [Plug, "Integrations", "CRM, accounting, email, messaging and the tools you already use."],
];

const approach = [
  ["We learn your language", "A short discovery call to understand your customers, your terms and what matters in your industry."],
  ["We ask about the rules", "Privacy, payments and accessibility requirements differ by sector and country. We raise them early and design with them in mind."],
  ["We reuse what already works", "Proven building blocks get you live sooner, then we tailor the details to your business."],
] as const;

/* ------------------------------ HERO ------------------------------ */

function Ring() {
  const ringItems = INDUSTRIES_DATA.slice(0, 8);
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[460px]">
      <div className="absolute -inset-8 -z-10 rounded-full opacity-70 blur-2xl" style={{ background: `radial-gradient(closest-side, ${COBALT}88, transparent)` }} />
      <div className="absolute inset-[11%] rounded-full border border-dashed border-white/20" />
      <div className="absolute inset-[30%] rounded-full border border-white/10" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-28 w-28 items-center justify-center rounded-full border border-white/25 bg-[#0B1F3B] text-center shadow-[0_0_80px_rgba(47,123,255,.5)]">
          <span className={`${pop.className} text-sm font-semibold leading-tight tracking-[-0.01em]`}>12<br />sectors</span>
        </div>
      </div>
      <div className="orbit absolute inset-0">
        {ringItems.map((x, i) => {
          const a = (i / ringItems.length) * Math.PI * 2 - Math.PI / 2;
          const Icon = ICONS[x.iconKey];
          return (
            <div key={x.slug} className="absolute" style={{ left: `${50 + Math.cos(a) * 41}%`, top: `${50 + Math.sin(a) * 41}%` }}>
              <div className="orbit-i -ml-7 -mt-7 flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#0B1F3B] text-[#6EA1FF] shadow-[0_10px_40px_rgba(2,5,11,.5)]"><Icon size={22} /></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden text-white" aria-label="Industries" style={{ background: `radial-gradient(70% 60% at 76% 34%, ${COBALT}70 0%, transparent 65%), radial-gradient(50% 50% at 8% 90%, ${COBALT}33 0%, transparent 70%), linear-gradient(180deg, ${BLACK} 0%, ${NAVY} 100%)` }}>
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 -z-10 opacity-[0.16]" />
      <div className={`${wrap} relative grid min-h-[88svh] items-center gap-14 pb-24 pt-32 lg:grid-cols-12 lg:pt-36`}>
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/[0.06] py-2 pl-3 pr-5 text-[11px] uppercase tracking-[0.18em] text-[#DCE7FB]">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2F7BFF] opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-[#2F7BFF]" /></span>
            12 Specialized Industries
          </p>
          <h1 className={`${pop.className} mt-7 text-[clamp(2.7rem,6.4vw,6.2rem)] font-extralight leading-[0.96] tracking-[-0.045em] [text-shadow:0_2px_40px_rgba(2,5,11,.5)]`}>
            <span className="block">Built for the</span>
            <span className="block"><b className="font-bold">way you</b> <Acc>work.</Acc></span>
          </h1>
          <p className="mt-8 max-w-lg text-lg font-light leading-relaxed text-[#DCE7FB]">
            Every industry has its own buyers, compliance rules, and daily habits. Explore dedicated industry playbooks shaped by our 22 live builds across healthcare, retail, logistics, manufacturing, energy, agriculture, and AI.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#directory" className={`group inline-flex items-center gap-3 rounded-full bg-[#0047AB] px-8 py-4 text-sm font-medium text-white transition hover:bg-white hover:text-[#0B1F3B] ${ringDark}`}>
              Browse all 12 sectors <ArrowRight size={16} className="transition group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <Link href="/contact#contact-form" className={`inline-flex items-center rounded-full border border-white/30 px-8 py-4 text-sm font-medium text-white transition hover:border-white ${ringDark}`}>Talk to us</Link>
          </div>
        </div>
        <div className="lg:col-span-5"><Ring /></div>
      </div>
    </section>
  );
}

/* ------------------------------ DIRECTORY GRID (IMAGE RICH) ------------------------------ */

function Directory() {
  return (
    <section id="directory" className="bg-white py-20 md:py-28" aria-label="All 12 industries directory">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Lines className="t2 max-w-3xl" lines={[<>Every sector we</>, <><b className="font-bold">ship</b> <Acc dark={false}>in</Acc></>]} />
          <p className="rv max-w-sm font-light leading-relaxed text-[#3B4A63]">
            Open any industry guide below to read specific workflows, bottlenecks we solve, and matching live portfolio builds.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES_DATA.map((ind) => {
            const Icon = ICONS[ind.iconKey];
            return (
              <li key={ind.slug}>
                <Link
                  href={`/industries/${ind.slug}`}
                  className={`group flex h-full flex-col overflow-hidden rounded-[8px] border border-[#CBD8EE] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#0047AB] hover:shadow-[0_24px_60px_rgba(11,31,59,.1)] ${ring}`}
                >
                  <div
                    className="relative aspect-[16/10] overflow-hidden"
                    style={{ background: `linear-gradient(140deg, ${NAVY}, ${COBALT})` }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={ind.heroImage}
                      alt={ind.heroImageAlt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#02050B]/80 via-[#02050B]/20 to-transparent" />
                    <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-[6px] border border-white/25 bg-[#050E1F]/70 text-[#93C5FD] backdrop-blur-sm">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="absolute bottom-4 left-4 right-4 text-xs font-medium text-[#CFE2FF]">
                      {ind.portfolioSlugs.length} portfolio case{ind.portfolioSlugs.length === 1 ? "" : "s"}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className={`${pop.className} flex items-center justify-between gap-2 text-xl font-semibold tracking-[-0.015em] text-[#0B1F3B] group-hover:text-[#0047AB]`}>
                      {ind.name}
                      <ArrowUpRight size={18} className="shrink-0 text-[#0047AB] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm font-light leading-relaxed text-[#3B4A63]">
                      {ind.tagline}
                    </p>
                    <p className="mt-4 border-t border-[#E6EEF9] pt-3 text-xs font-medium text-[#0047AB]">
                      Explore {ind.shortName} solutions →
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------ EXPLORER ------------------------------ */

function Explorer() {
  const [sel, setSel] = React.useState(0);
  const x = INDUSTRIES_DATA[sel];
  const Icon = ICONS[x.iconKey];
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = INDUSTRIES_DATA.length;
    const next = e.key === "ArrowDown" || e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (i - 1 + n) % n : -1;
    if (next < 0) return;
    e.preventDefault();
    setSel(next);
    (e.currentTarget.parentElement?.children[next] as HTMLElement | undefined)?.focus();
  };

  return (
    <section id="explore" className="bg-[#F4F8FE] py-24 md:py-32" aria-label="Interactive industry explorer">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Lines className="t2 max-w-3xl" lines={[<>Compare fit</>, <><b className="font-bold">side</b> <Acc dark={false}>by side</Acc></>]} />
          <p className="rv max-w-sm font-light leading-relaxed text-[#3B4A63]">Pick any industry on the left to preview common deliverables, bottlenecks solved, and open its full guide.</p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div role="tablist" aria-label="Industries" aria-orientation="vertical" className="lg:col-span-5">
            {INDUSTRIES_DATA.map((it, i) => {
              const I = ICONS[it.iconKey];
              return (
                <button key={it.slug} role="tab" id={`ind-tab-${i}`} aria-selected={sel === i} aria-controls="ind-panel" tabIndex={sel === i ? 0 : -1} onClick={() => setSel(i)} onMouseEnter={() => window.matchMedia("(hover:hover)").matches && setSel(i)} onKeyDown={(e) => onKey(e, i)}
                  className={`group flex w-full items-center gap-4 border-t border-[#CBD8EE] py-4 pr-3 text-left transition last:border-b ${ring}`}>
                  <span className="w-6 text-xs text-[#5B6B84]">{String(i + 1).padStart(2, "0")}</span>
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] transition-colors ${sel === i ? "bg-[#0047AB] text-white" : "bg-white text-[#0047AB]"}`}><I size={18} aria-hidden="true" /></span>
                  <span className={`${pop.className} flex-1 text-lg tracking-[-0.02em] transition-colors md:text-xl ${sel === i ? "font-semibold text-[#0047AB]" : "font-light text-[#0B1F3B] group-hover:text-[#0047AB]"}`}>{it.name}</span>
                  <ArrowRight size={17} className={`text-[#0047AB] transition ${sel === i ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`} aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div id="ind-panel" role="tabpanel" aria-labelledby={`ind-tab-${sel}`} className="lg:col-span-7">
            <div key={sel} className="mk-swap overflow-hidden rounded-[10px] text-white shadow-[0_40px_100px_rgba(11,31,59,.3)] lg:sticky lg:top-28" style={{ background: `linear-gradient(150deg, ${NAVY} 0%, #0A2A57 60%, ${COBALT} 130%)` }}>
              <div className="relative h-52 w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={x.heroImage} alt={x.heroImageAlt} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0B1F3B] via-[#0B1F3B]/45 to-transparent" />
                <span className="absolute bottom-4 left-8 flex h-12 w-12 items-center justify-center rounded-full bg-[#0047AB]/90 text-white shadow-lg">
                  <Icon size={22} aria-hidden="true" />
                </span>
              </div>
              <div className="p-8 md:p-10">
                <h3 className={`${pop.className} text-2xl font-semibold leading-[1.15] tracking-[-0.03em] md:text-3xl`}>{x.tagline}</h3>
                <p className="mt-4 max-w-xl font-light leading-relaxed text-[#DCE7FB]">{x.intro}</p>

                <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#6EA1FF]">What we build</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {x.builds.slice(0, 4).map((b) => <li key={b} className="flex items-start gap-3 text-sm text-[#E6EEFF]"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2F7BFF] text-white"><Check size={12} strokeWidth={3} aria-hidden="true" /></span>{b}</li>)}
                </ul>

                <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#6EA1FF]">Common challenges, and how we help</p>
                <ul className="mt-3 divide-y divide-white/10 border-y border-white/10">
                  {x.challenges.map(([c, h]) => (
                    <li key={c} className="grid gap-1 py-3.5 text-sm sm:grid-cols-2 sm:gap-6"><span className="font-medium">{c}</span><span className="font-light text-[#BFD4FF]">{h}</span></li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <Link href={`/industries/${x.slug}`} className={`group inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-[#0B1F3B] transition hover:bg-[#0047AB] hover:text-white ${ringDark}`}>
                    Open {x.shortName} page <ArrowRight size={16} className="transition group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                  <Link href={`/contact?industry=${encodeURIComponent(x.name)}#contact-form`} className={`inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-medium text-white transition hover:border-white hover:bg-white/10 ${ringDark}`}>
                    Discuss {x.shortName} <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ BUILDING BLOCKS ------------------------------ */

function Blocks() {
  return (
    <section className="bg-white py-24 md:py-32" aria-label="Building blocks">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Lines className="t2 max-w-3xl" lines={[<>Different industries,</>, <><b className="font-bold">shared</b> <Acc dark={false}>foundations</Acc></>]} />
          <p className="rv max-w-sm font-light leading-relaxed text-[#3B4A63]">Most businesses need a few of the same things. We start from proven building blocks and shape them to fit you.</p>
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {blocks.map(([I, t, d], i) => (
            <li key={t} className="rv group rounded-[4px] border border-[#CBD8EE] bg-[#F4F8FE] p-8 transition-colors duration-300 hover:border-[#0047AB] hover:bg-white" style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
              <span className="flex h-12 w-12 items-center justify-center rounded-[4px] bg-white text-[#0047AB] transition-colors duration-300 group-hover:bg-[#0047AB] group-hover:text-white"><I size={24} aria-hidden="true" /></span>
              <h3 className={`${pop.className} mt-8 text-xl font-semibold tracking-[-0.01em]`}>{t}</h3>
              <p className="mt-3 font-light leading-relaxed text-[#3B4A63]">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------ APPROACH ------------------------------ */

function Approach() {
  return (
    <section className="relative overflow-hidden py-24 text-white md:py-32" aria-label="How we approach a new industry" style={{ background: `linear-gradient(180deg, ${NAVY} 0%, ${BLACK} 100%)` }}>
      <div aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(circle at 88% 12%, rgba(0,71,171,.5), transparent 50%)" }} />
      <div className={`${wrap} relative`}>
        <div className="mx-auto max-w-2xl text-center">
          <Lines className="t2" lines={[<>New to us? <Acc>New to your sector?</Acc></>]} />
          <p className="rv mt-5 font-light text-white/70">Here is how we make sure the work fits your industry from day one.</p>
        </div>
        <ol className="mt-16 grid gap-px overflow-hidden rounded-[4px] border border-white/15 bg-white/15 md:grid-cols-3">
          {approach.map(([t, d], i) => (
            <li key={t} className="rv bg-[#0B1F3B] p-8 md:p-10" style={{ transitionDelay: `${i * 90}ms` }}>
              <span className="text-sm text-[#6EA1FF]">0{i + 1}</span>
              <h3 className={`${pop.className} mt-6 text-2xl font-extralight tracking-[-0.03em]`}>{t}</h3>
              <p className="mt-3 font-light leading-relaxed text-white/70">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------ FAQ + CLOSING CTA ------------------------------ */

function IndustriesFaq({ faqs }: { faqs: readonly FaqItem[] }) {
  if (!faqs.length) return null;
  return (
    <section className="bg-[#F4F8FE] py-20 md:py-28" aria-label="Industry questions">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 className={`${pop.className} text-[clamp(2rem,4vw,3.4rem)] font-extralight leading-[1.05] tracking-[-0.035em]`}>
              Sector <b className="font-bold">questions</b>
            </h2>
            <p className="mt-5 max-w-xs font-light leading-relaxed text-[#3B4A63]">
              How we handle regional compliance, bilingual UX, and ERP or clinic tool integrations.
            </p>
          </div>
        </div>
        <div className="lg:col-span-8">
          {faqs.map((entry) => {
            const [q, a] = "q" in entry ? [entry.q, entry.a] : entry;
            return (
              <details key={q} className="group border-t border-[#CBD8EE] last:border-b">
                <summary className={`flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left ${ring} [&::-webkit-details-marker]:hidden`}>
                  <span className={`${pop.className} text-lg font-semibold tracking-[-0.01em] text-[#0B1F3B] md:text-xl`}>{q}</span>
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
  );
}

function Closing() {
  return (
    <ConversionFunnel
      eyebrow="Your industry"
      headingPrefix="Operating in a"
      headingAccent="specialist"
      headingBold="niche?"
      description="Our core booking, ERP, CRM, and SEO building blocks adapt cleanly to regulated or niche sectors. Tell us how your team operates today and we will propose a focused phase-one rollout."
      secondaryHref="/projects"
      secondaryLabel="See live industry builds"
    />
  );
}

const PAGE_CSS = `
.ln{overflow:hidden;padding-bottom:.16em;margin-bottom:-.16em}
.ln>span{display:block;transform:translateY(112%);transition:transform 1.2s cubic-bezier(.16,1,.3,1)}
.in .ln>span{transform:none}
.rv{opacity:0;transform:translateY(48px);transition:opacity .9s ease,transform 1.1s cubic-bezier(.16,1,.3,1)}
.rv.in{opacity:1;transform:none}
.t2{font-size:clamp(2.2rem,4.5vw,4.2rem);line-height:1.02;letter-spacing:-.035em}
.hero-grid{background-image:linear-gradient(rgba(110,161,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(110,161,255,.5) 1px,transparent 1px);background-size:64px 64px;-webkit-mask-image:radial-gradient(75% 75% at 70% 40%,#000,transparent);mask-image:radial-gradient(75% 75% at 70% 40%,#000,transparent)}
@keyframes mkswap{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.mk-swap{animation:mkswap .55s cubic-bezier(.16,1,.3,1) both}
@keyframes orbit{to{transform:rotate(360deg)}}
.orbit{animation:orbit 70s linear infinite;will-change:transform}
.orbit-i{animation:orbit 70s linear infinite reverse;will-change:transform}
@media (prefers-reduced-motion:reduce){.orbit,.orbit-i,.mk-swap{animation:none!important}.ln>span,.rv{transform:none!important;opacity:1!important;transition:none!important}}
`;

const wrap = "mx-auto w-full max-w-[1400px] px-6 md:px-12";
const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7BFF] focus-visible:ring-offset-2";
const ringDark = `${ring} focus-visible:ring-offset-[#0B1F3B]`;

function Lines({ lines, className = "", h1 = false }: { lines: React.ReactNode[]; className?: string; h1?: boolean }) {
  const Tag = (h1 ? "h1" : "h2") as "h2";
  return (
    <Tag data-r className={`${pop.className} font-extralight ${className}`}>
      {lines.map((l, i) => (
        <span key={i} className="ln block">
          <span style={{ transitionDelay: `${i * 110}ms` }}>{l}</span>
        </span>
      ))}
    </Tag>
  );
}

const Acc = ({ children, dark = true }: { children: React.ReactNode; dark?: boolean }) => (
  <span className={`${pw.className} text-[.58em] font-normal tracking-normal ${dark ? "text-[#6EA1FF]" : "text-[#0047AB]"}`}>{children}</span>
);

export default function IndustriesClient({
  faqs = [],
  geo,
}: {
  faqs?: readonly FaqItem[];
  geo?: React.ReactNode;
}) {
  const main = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const el = main.current!;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );
    el.querySelectorAll("[data-r],.rv").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <main ref={main} id="main" className={`${rob.className} overflow-x-clip bg-white text-[#0B1F3B]`}>
      <style>{PAGE_CSS}</style>
      <Hero />
      <Directory />
      <Explorer />
      <Blocks />
      <Approach />
      {geo}
      <IndustriesFaq faqs={faqs} />
      <Closing />
    </main>
  );
}
