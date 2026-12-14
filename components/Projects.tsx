import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Acc, Lines, img, pop, ring, wrap } from "./shared";

const featuredProjects = [
  ["Hivenox", "A product website for an AI services platform explaining its modular AI Workers clearly.", ["SaaS", "AI", "Website"], "Next.js, Tailwind CSS", "https://hivenox.vercel.app/en", "photo-1677442136019-21780ecad995"],
  ["Ajax Global", "A B2B outsourcing website with structured service pages and reusable components.", ["B2B", "Website"], "Next.js, Tailwind CSS", "https://ajaxglobal.com", "photo-1519389950473-47ba0277781c"],
  ["Khas Pure Food", "Full-stack food e-commerce storefront paired with integrated ERP and POS admin workflows.", ["E-Commerce", "ERP & POS"], "Next.js, ERP/POS", "https://khaspurefood.pk", "photo-1596040033229-a9821ebd058d"],
  ["Dentlynk", "Dental clinic management SaaS for patient records, appointments, and clinic workflows.", ["SaaS", "Healthcare"], "React, Next.js", "https://dentlynk.vercel.app/", "photo-1629909613654-28e377c37b09"],
  ["Skills Aura", "A conversion-focused educational platform for an online trading academy.", ["Education", "Platform"], "Next.js, Tailwind CSS", "https://skills-aura.vercel.app/", "photo-1503676260728-1c00da094a0b"],
  ["Shahzaman Groups", "Corporate multi-brand website spanning General Trading, Livestock, and Construction.", ["Multi-brand", "Corporate"], "Next.js, Tailwind CSS", "https://shahzamangroups.com", "photo-1486406146926-c627a92ad1ab"],
] as const;

export default function Projects() {
  return (
    <section data-hs className="bg-white lg:h-[340vh]" aria-labelledby="prj">
      <div className="py-24 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden lg:py-0">
        <div className={`${wrap} flex flex-wrap items-end justify-between gap-6`}>
          <Lines className="max-w-3xl t2 text-[#0B1F3B]" lines={[<>Selected <b className="font-bold">projects</b></>, <>built to <Acc dark={false}>perform</Acc></>]} />
          <Link href="/projects" id="prj" data-magnetic className={`inline-flex items-center gap-2 rounded-full bg-[#0B1F3B] px-6 py-3 font-medium text-white transition hover:bg-[#007BFF] ${ring}`}>All projects <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <div data-scroller className="mt-10 overflow-x-auto lg:overflow-visible">
          <div data-track className="flex w-max gap-6 px-6 pb-4 md:px-12 lg:pr-24">
            {featuredProjects.map(([t, d, tags, stack, href, photoId]) => (
              <a key={t} href={href} target="_blank" rel="noopener noreferrer" data-tilt data-cursor="view" className={`gb group block w-[82vw] shrink-0 overflow-hidden rounded-[4px] border border-[#E2E8F0] bg-white md:w-[46vw] lg:w-[30vw] ${ring}`}>
                <div className="relative h-[30vh] min-h-[210px] overflow-hidden bg-gradient-to-br from-[#0B1F3B] to-[#0047AB]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img(photoId, 900)}
                    alt={`${t} project showcase`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-105 group-hover:opacity-95"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#050E1F]/90 via-[#050E1F]/35 to-[#050E1F]/25" />
                  <ul className="absolute left-4 top-4 flex flex-wrap gap-2">{tags.map((g) => <li key={g} className="rounded-full bg-white/95 px-3 py-1 text-xs font-medium text-[#0052CC] shadow-sm">{g}</li>)}</ul>
                  <p className={`${pop.className} absolute bottom-5 left-5 right-5 text-2xl font-semibold tracking-[-0.02em] text-white [text-shadow:0_2px_16px_rgba(2,5,11,.6)]`}>{t}</p>
                </div>
                <div className="p-6">
                  <h3 className={`${pop.className} flex items-start justify-between gap-3 text-xl font-semibold tracking-[-0.01em] text-[#0B1F3B]`}>{t}<ArrowUpRight size={20} className="mt-1 shrink-0 text-[#007BFF] transition group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" /></h3>
                  <p className="mt-2 font-light leading-relaxed text-[#475569]">{d}</p>
                  <p className="mt-4 border-t border-[#E5E7EB] pt-3 text-sm text-[#64748B]">Stack: <span className="font-medium text-[#1F2937]">{stack}</span></p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
