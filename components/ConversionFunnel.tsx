import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Acc, pop, ring, wrap } from "./shared";

type Props = {
  eyebrow?: string;
  headingPrefix?: string;
  headingAccent?: string;
  headingBold?: string;
  description?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  contactHref?: string;
};

const steps = [
  ["01", "Share your goal", "Send a quick brief or message us on WhatsApp in under two minutes."],
  ["02", "Free discovery call", "We review your needs and walk through options with zero obligation."],
  ["03", "Plan, timeline & quote", "Receive a clear fixed-scope proposal ready to kick off."],
] as const;

export default function ConversionFunnel({
  eyebrow = "Ready to start",
  headingPrefix = "Let's turn your idea",
  headingAccent = "into",
  headingBold = "growth.",
  description = "Tell us what you want to build. We reply within one business day with a clear plan, timeline and fixed quote.",
  secondaryHref,
  secondaryLabel,
  contactHref = "/contact#contact-form",
}: Props) {
  return (
    <section
      className="relative isolate overflow-hidden py-24 text-white md:py-32"
      aria-label="Start your project"
      style={{ background: "linear-gradient(125deg, #02050B 0%, #0B1F3B 50%, #0047AB 100%)" }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-60"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,.22) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
          WebkitMaskImage: "linear-gradient(to right, transparent 15%, #000)",
          maskImage: "linear-gradient(to right, transparent 15%, #000)",
        }}
      />
      <div className={wrap}>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#93C5FD]">
              <span className="h-px w-8 bg-[#00B4FF]" />
              {eyebrow}
            </p>
            <h2 className={`${pop.className} mt-5 text-[clamp(2.2rem,5vw,4.5rem)] font-extralight leading-[1.02] tracking-[-0.035em]`}>
              <span className="block">{headingPrefix}</span>
              <span className="block">
                <Acc>{headingAccent}</Acc> <b className="font-bold">{headingBold}</b>
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-lg font-light leading-relaxed text-[#CFE2FF]">
              {description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href={contactHref}
                className={`group inline-flex items-center gap-3 rounded-full bg-white py-3.5 pl-7 pr-4 text-sm font-medium text-[#0B1F3B] transition hover:bg-[#007BFF] hover:text-white ${ring} focus-visible:ring-offset-[#0B1F3B]`}
              >
                Get a free quote
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0047AB] text-white transition group-hover:bg-white group-hover:text-[#0B1F3B]">
                  <ArrowRight size={16} aria-hidden="true" />
                </span>
              </Link>
              <a
                href="tel:+923256036838"
                className={`inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-white/[0.06] px-6 py-3.5 text-sm font-medium text-white transition hover:border-white hover:bg-white/15 ${ring} focus-visible:ring-offset-[#0B1F3B]`}
              >
                <Phone size={16} className="text-[#38BDF8]" aria-hidden="true" />
                Call +92 325 6036838
              </a>
              <a
                href="https://wa.me/923256036838"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-white/[0.06] px-6 py-3.5 text-sm font-medium text-white transition hover:border-white hover:bg-white/15 ${ring} focus-visible:ring-offset-[#0B1F3B]`}
              >
                <FaWhatsapp size={16} className="text-[#34D399]" aria-hidden="true" />
                WhatsApp
              </a>
              {secondaryHref && secondaryLabel && (
                <Link
                  href={secondaryHref}
                  className={`inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-[#CFE2FF] transition hover:border-white hover:text-white ${ring} focus-visible:ring-offset-[#0B1F3B]`}
                >
                  {secondaryLabel}
                </Link>
              )}
            </div>

            <p className="mt-5 flex items-center gap-2 text-sm text-[#9DB8E8]">
              <Mail size={15} className="shrink-0 text-[#38BDF8]" aria-hidden="true" />
              <span>
                Direct email:{" "}
                <a
                  href="mailto:info@devntomsolutions.com"
                  className={`font-medium text-white underline decoration-[#6EA1FF] underline-offset-4 hover:text-[#93C5FD] ${ring}`}
                >
                  info@devntomsolutions.com
                </a>
              </span>
            </p>
          </div>

          <ol className="grid gap-3 lg:col-span-5">
            {steps.map(([num, title, text]) => (
              <li
                key={num}
                className="flex items-start gap-4 rounded-[8px] border border-white/15 bg-white/[0.05] p-5 backdrop-blur-sm"
              >
                <span className={`${pop.className} flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#007BFF] font-mono text-xs font-semibold text-white`}>
                  {num}
                </span>
                <div>
                  <h3 className={`${pop.className} text-base font-semibold text-white`}>{title}</h3>
                  <p className="mt-1 text-sm font-light leading-relaxed text-[#CFE2FF]">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
