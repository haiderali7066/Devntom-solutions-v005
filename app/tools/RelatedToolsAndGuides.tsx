import Link from "next/link";
import { ArrowUpRight, BookOpen, Wrench } from "lucide-react";

export type RelatedToolLink = {
  href: string;
  title: string;
  description: string;
};

export type RelatedGuideLink = {
  href: string;
  title: string;
  description: string;
};

export default function RelatedToolsAndGuides({
  tools,
  guides,
  dark = false,
}: {
  tools: readonly RelatedToolLink[];
  guides: readonly RelatedGuideLink[];
  dark?: boolean;
}) {
  return (
    <section
      className={dark ? "border-t border-white/10 bg-[#05070F] px-5 py-14 text-white sm:py-16" : "border-t border-slate-200 bg-white px-5 py-14 sm:py-16"}
      aria-label="Related tools and reading"
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className={`font-mono text-xs font-semibold uppercase tracking-[0.16em] ${dark ? "text-sky-400" : "text-[#0047AB]"}`}>
              Keep exploring
            </p>
            <h2 className={`mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl ${dark ? "text-white" : "text-slate-900"}`}>
              Related tools &amp; practical guides
            </h2>
          </div>
          <Link
            href="/tools"
            className={`inline-flex items-center gap-1.5 text-sm font-semibold transition ${dark ? "text-sky-400 hover:text-white" : "text-[#0047AB] hover:text-[#0B1F3B]"}`}
          >
            View all 10 tools <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div>
            <p className={`mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] ${dark ? "text-slate-400" : "text-slate-500"}`}>
              <Wrench size={14} aria-hidden="true" /> Companion browser tools
            </p>
            <ul className="space-y-3">
              {tools.map((t) => (
                <li key={t.href}>
                  <Link
                    href={t.href}
                    className={`group flex items-start justify-between gap-4 rounded-xl border p-4 transition ${
                      dark
                        ? "border-white/10 bg-white/[0.03] hover:border-sky-400/50 hover:bg-white/[0.06]"
                        : "border-slate-200 bg-slate-50/70 hover:border-[#0047AB]/50 hover:bg-[#F4F8FE]"
                    }`}
                  >
                    <div>
                      <h3 className={`text-base font-bold ${dark ? "text-white group-hover:text-sky-300" : "text-slate-900 group-hover:text-[#0047AB]"}`}>
                        {t.title}
                      </h3>
                      <p className={`mt-1 text-sm leading-relaxed ${dark ? "text-slate-300" : "text-slate-600"}`}>
                        {t.description}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={17}
                      className={`mt-0.5 shrink-0 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${dark ? "text-sky-400" : "text-[#0047AB]"}`}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={`mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] ${dark ? "text-slate-400" : "text-slate-500"}`}>
              <BookOpen size={14} aria-hidden="true" /> Step-by-step guides
            </p>
            <ul className="space-y-3">
              {guides.map((g) => (
                <li key={g.href}>
                  <Link
                    href={g.href}
                    className={`group flex items-start justify-between gap-4 rounded-xl border p-4 transition ${
                      dark
                        ? "border-white/10 bg-white/[0.03] hover:border-sky-400/50 hover:bg-white/[0.06]"
                        : "border-slate-200 bg-slate-50/70 hover:border-[#0047AB]/50 hover:bg-[#F4F8FE]"
                    }`}
                  >
                    <div>
                      <h3 className={`text-base font-bold ${dark ? "text-white group-hover:text-sky-300" : "text-slate-900 group-hover:text-[#0047AB]"}`}>
                        {g.title}
                      </h3>
                      <p className={`mt-1 text-sm leading-relaxed ${dark ? "text-slate-300" : "text-slate-600"}`}>
                        {g.description}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={17}
                      className={`mt-0.5 shrink-0 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${dark ? "text-sky-400" : "text-[#0047AB]"}`}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
