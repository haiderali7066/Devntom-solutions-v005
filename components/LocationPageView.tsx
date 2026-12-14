import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Mail, MapPin, Phone, Plus, Wrench } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import ConversionFunnel from "@/components/ConversionFunnel";
import { Acc, pop, ring, rob, services, wrap } from "@/components/shared";
import type { FaqItem } from "@/lib/seo-schema";

export type LocationPageContent = {
  city: string;
  country: string;
  regionLabel: string;
  eyebrow: string;
  h1Line1: string;
  h1Accent: string;
  h1Bold: string;
  heroSummary: string;
  directAnswerTitle: string;
  directAnswerBody: string;
  highlights: readonly string[];
  telephone?: string;
  telephoneHref?: string;
  whatsappHref: string;
  whatsappLabel: string;
  email: string;
  timezoneLabel: string;
  languagesLabel: string;
  overviewHeading: string;
  overviewParagraphs: readonly string[];
  focusAreas: readonly { title: string; summary: string; points: readonly string[] }[];
  sectors: readonly [string, string][];
  tools: readonly { name: string; href: string; desc: string }[];
  faqs: readonly FaqItem[];
  otherLocations: readonly { city: string; country: string; href: string }[];
  contactServiceQuery?: string;
};

export default function LocationPageView({ data }: { data: LocationPageContent }) {
  const contactHref = data.contactServiceQuery
    ? `/contact?service=${encodeURIComponent(data.contactServiceQuery)}#contact-form`
    : "/contact#contact-form";

  return (
    <main id="main" className={`${rob.className} overflow-x-clip bg-white text-[#0B1F3B]`}>
      {/* HERO (zero opacity/transform delay for fast LCP) */}
      <section
        className="relative isolate overflow-hidden text-white"
        aria-label={`${data.city} office and services`}
        style={{
          background:
            "radial-gradient(70% 60% at 76% 32%, rgba(0,71,171,.46) 0%, transparent 65%), radial-gradient(50% 50% at 8% 92%, rgba(0,71,171,.22) 0%, transparent 70%), linear-gradient(180deg, #02050B 0%, #0B1F3B 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.14]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(110,161,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(110,161,255,.5) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            WebkitMaskImage: "radial-gradient(75% 75% at 70% 40%, #000, transparent)",
            maskImage: "radial-gradient(75% 75% at 70% 40%, #000, transparent)",
          }}
        />

        <div className={`${wrap} relative pb-24 pt-32 md:pb-32 md:pt-40`}>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-[#B8C9DE]">
            <Link href="/" className={`rounded-[3px] transition hover:text-white ${ring}`}>Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/contact" className={`rounded-[3px] transition hover:text-white ${ring}`}>Contact &amp; Offices</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white">{data.city}</span>
          </nav>

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/[0.06] py-2 pl-3 pr-5 text-[11px] uppercase tracking-[0.18em] text-[#DCE7FB]">
                <MapPin size={13} className="text-[#6EA1FF]" aria-hidden="true" />
                {data.eyebrow}
              </p>
              <h1 className={`${pop.className} mt-7 text-[clamp(2.4rem,5.4vw,4.9rem)] font-extralight leading-[0.98] tracking-[-0.04em] [text-shadow:0_2px_40px_rgba(2,5,11,.5)]`}>
                <span className="block">{data.h1Line1}</span>
                <span className="mt-1 block">
                  <Acc>{data.h1Accent}</Acc> <b className="font-bold">{data.h1Bold}</b>
                </span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg font-light leading-relaxed text-[#DCE7FB]">
                {data.heroSummary}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href={contactHref}
                  className={`group inline-flex items-center gap-3 rounded-full bg-[#0047AB] px-8 py-4 text-sm font-medium text-white transition hover:bg-white hover:text-[#0B1F3B] ${ring} focus-visible:ring-offset-[#0B1F3B]`}
                >
                  Request a free consultation
                  <ArrowRight size={16} className="transition group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                {data.telephone && data.telephoneHref && (
                  <a
                    href={data.telephoneHref}
                    className={`inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-4 text-sm font-medium text-white transition hover:border-white hover:bg-white/10 ${ring} focus-visible:ring-offset-[#0B1F3B]`}
                  >
                    <Phone size={15} className="text-[#6EA1FF]" aria-hidden="true" />
                    Call {data.telephone}
                  </a>
                )}
                <a
                  href={data.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-4 text-sm font-medium text-white transition hover:border-white hover:bg-white/10 ${ring} focus-visible:ring-offset-[#0B1F3B]`}
                >
                  <FaWhatsapp size={16} className="text-[#34D399]" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>

              <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-sm text-[#DCE7FB]">
                {data.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2F7BFF] text-white">
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="rounded-[14px] border border-white/15 bg-white/[0.06] p-7 backdrop-blur-md lg:col-span-5 md:p-9" aria-label={`${data.city} office details`}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#93C5FD]">Regional hub</p>
              <h2 className={`${pop.className} mt-3 text-2xl font-semibold tracking-[-0.02em] text-white`}>
                Devntom Solutions — {data.city}
              </h2>
              <p className="mt-2 text-sm font-light leading-relaxed text-[#CFE2FF]">{data.regionLabel}</p>

              <dl className="mt-6 divide-y divide-white/10 border-y border-white/10 text-sm">
                {data.telephone && data.telephoneHref && (
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="text-[#B8C9DE]">Direct phone</dt>
                    <dd>
                      <a href={data.telephoneHref} className="font-medium text-white underline decoration-[#6EA1FF] underline-offset-4 hover:text-[#93C5FD]">
                        {data.telephone}
                      </a>
                    </dd>
                  </div>
                )}
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-[#B8C9DE]">WhatsApp</dt>
                  <dd>
                    <a href={data.whatsappHref} target="_blank" rel="noopener noreferrer" className="font-medium text-white underline decoration-[#34D399] underline-offset-4 hover:text-[#93C5FD]">
                      {data.whatsappLabel}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-[#B8C9DE]">Email</dt>
                  <dd>
                    <a href={`mailto:${data.email}`} className="font-medium text-white underline decoration-[#6EA1FF] underline-offset-4 hover:text-[#93C5FD]">
                      {data.email}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-[#B8C9DE]">Time zone</dt>
                  <dd className="text-white">{data.timezoneLabel}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-[#B8C9DE]">Languages</dt>
                  <dd className="text-white">{data.languagesLabel}</dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-2.5 text-xs">
                {data.otherLocations.map((loc) => (
                  <Link
                    key={loc.href}
                    href={loc.href}
                    className={`inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-[#CFE2FF] transition hover:border-white hover:text-white ${ring}`}
                  >
                    {loc.city}, {loc.country}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* AEO DIRECT ANSWER + REGIONAL OVERVIEW */}
      <section className="bg-white py-20 md:py-28" aria-label={`Technology services in ${data.city}`}>
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-7">
            <h2 className={`${pop.className} text-[clamp(2rem,4vw,3.4rem)] font-extralight leading-[1.05] tracking-[-0.035em] text-[#0B1F3B]`}>
              {data.overviewHeading}
            </h2>
            <div className="mt-7 space-y-5 text-lg font-light leading-relaxed text-[#3B4A63]">
              {data.overviewParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div data-aeo-summary="true" className="rounded-[12px] border border-[#CBD8EE] bg-[#F4F8FE] p-7 md:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0047AB]">Quick answer</p>
              <h3 className={`${pop.className} mt-3 text-xl font-semibold tracking-[-0.015em] text-[#0B1F3B]`}>
                {data.directAnswerTitle}
              </h3>
              <p className="mt-3 text-base font-light leading-relaxed text-[#3B4A63]">
                {data.directAnswerBody}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/services"
                  className={`inline-flex items-center gap-2 rounded-full bg-[#0047AB] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#0B1F3B] ${ring}`}
                >
                  All 7 core services <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <a
                  href={`mailto:${data.email}`}
                  className={`inline-flex items-center gap-2 rounded-full border border-[#CBD8EE] bg-white px-5 py-2.5 text-sm font-medium text-[#0B1F3B] transition hover:border-[#0047AB] hover:text-[#0047AB] ${ring}`}
                >
                  <Mail size={15} className="text-[#0047AB]" aria-hidden="true" />
                  Email our team
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE REGIONAL CAPABILITIES */}
      <section className="bg-[#F4F8FE] py-20 md:py-28" aria-label={`What we build in ${data.city}`}>
        <div className={wrap}>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0047AB]">Connected capabilities</p>
            <h2 className={`${pop.className} mt-3 text-[clamp(2rem,4vw,3.4rem)] font-extralight leading-[1.05] tracking-[-0.035em]`}>
              How we help businesses in <b className="font-bold">{data.city}</b> grow
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {data.focusAreas.map((area) => (
              <article key={area.title} className="flex flex-col rounded-[8px] border border-[#CBD8EE] bg-white p-7 md:p-8">
                <h3 className={`${pop.className} text-xl font-semibold tracking-[-0.015em] text-[#0B1F3B]`}>{area.title}</h3>
                <p className="mt-3 font-light leading-relaxed text-[#3B4A63]">{area.summary}</p>
                <ul className="mt-6 space-y-2.5 text-sm text-[#0B1F3B]">
                  {area.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <Check size={15} className="mt-0.5 shrink-0 text-[#0047AB]" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ALL 7 CORE SERVICES + SECTORS */}
      <section className="bg-white py-20 md:py-28" aria-label="Services and sectors">
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0047AB]">Full capability suite</p>
              <h2 className={`${pop.className} mt-3 text-[clamp(2rem,4vw,3.2rem)] font-extralight leading-[1.05] tracking-[-0.035em]`}>
                Services available from our <b className="font-bold">{data.city}</b> hub
              </h2>
            </div>
            <Link href="/projects" className={`inline-flex items-center gap-2 text-sm font-medium text-[#0047AB] underline underline-offset-4 ${ring}`}>
              Explore selected projects <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(([Icon, name, href, desc]) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`group flex h-full flex-col justify-between gap-6 rounded-[6px] border border-[#CBD8EE] p-6 transition-colors duration-300 hover:border-[#0047AB] hover:bg-[#F4F8FE] ${ring}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-[6px] bg-[#E3ECFB] text-[#0047AB] transition-colors group-hover:bg-[#0047AB] group-hover:text-white">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <ArrowUpRight size={20} className="text-[#0047AB] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className={`${pop.className} text-lg font-semibold tracking-[-0.01em] text-[#0B1F3B]`}>{name}</h3>
                    <p className="mt-2 text-sm font-light leading-relaxed text-[#3B4A63]">{desc}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-16 rounded-[10px] border border-[#CBD8EE] bg-[#0B1F3B] p-8 text-white md:p-12">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#93C5FD]">Industries we support</p>
                <h3 className={`${pop.className} mt-3 text-2xl font-semibold tracking-[-0.02em]`}>
                  Built for {data.country} business workflows
                </h3>
                <p className="mt-3 font-light leading-relaxed text-[#CFE2FF]">
                  Every sector brings its own customer expectations, payment methods and compliance needs. We align design, software and search visibility around how your market buys.
                </p>
                <Link href="/industries" className={`mt-6 inline-flex items-center gap-2 text-sm font-medium text-white underline decoration-[#6EA1FF] underline-offset-4 hover:text-[#93C5FD] ${ring}`}>
                  See all industries <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {data.sectors.map(([sectorName, sectorDesc]) => (
                  <li key={sectorName} className="rounded-[6px] border border-white/15 bg-white/[0.05] p-5">
                    <h4 className={`${pop.className} text-base font-semibold text-white`}>{sectorName}</h4>
                    <p className="mt-1.5 text-sm font-light leading-relaxed text-[#CFE2FF]">{sectorDesc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FREE ONLINE TOOLS FOR THIS MARKET */}
      <section className="bg-[#F4F8FE] py-20 md:py-24" aria-label="Recommended free tools">
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0047AB]">
                <Wrench size={14} aria-hidden="true" />
                Free utilities
              </p>
              <h2 className={`${pop.className} mt-3 text-[clamp(1.8rem,3.6vw,3rem)] font-extralight leading-[1.08] tracking-[-0.03em]`}>
                Practical tools for <b className="font-bold">{data.country}</b> teams
              </h2>
            </div>
            <Link href="/tools" className={`inline-flex items-center gap-2 text-sm font-medium text-[#0047AB] underline underline-offset-4 ${ring}`}>
              Browse all free tools <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {data.tools.map((tool) => (
              <li key={tool.href}>
                <Link
                  href={tool.href}
                  className={`group flex h-full flex-col justify-between gap-5 rounded-[8px] border border-[#CBD8EE] bg-white p-6 transition hover:border-[#0047AB] ${ring}`}
                >
                  <div>
                    <h3 className={`${pop.className} text-lg font-semibold text-[#0B1F3B] group-hover:text-[#0047AB]`}>{tool.name}</h3>
                    <p className="mt-2 text-sm font-light leading-relaxed text-[#3B4A63]">{tool.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0047AB]">
                    Open tool <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="bg-white py-20 md:py-28" aria-label="Frequently asked questions">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className={`${pop.className} text-[clamp(2rem,4vw,3.4rem)] font-extralight leading-[1.05] tracking-[-0.035em]`}>
                Questions about working in <b className="font-bold">{data.city}</b>
              </h2>
              <p className="mt-5 max-w-xs font-light leading-relaxed text-[#3B4A63]">
                Need specific answers about timelines, architecture or pricing? Write to{" "}
                <a href={`mailto:${data.email}`} className={`font-medium text-[#0047AB] underline underline-offset-4 ${ring}`}>
                  {data.email}
                </a>
                .
              </p>
            </div>
          </div>
          <div className="lg:col-span-8">
            {data.faqs.map((entry) => {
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

      <ConversionFunnel
        eyebrow={`${data.city} & international`}
        headingPrefix={`Start your ${data.city}`}
        headingAccent="digital"
        headingBold="project."
        description={`Speak directly with our team covering ${data.city} and ${data.country}. We respond within one business day with a clear technical plan, timeline and fixed-scope quote.`}
        secondaryHref="/tools/website-cost-calculator"
        secondaryLabel="Estimate project cost"
        contactHref={contactHref}
      />
    </main>
  );
}
