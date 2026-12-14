"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentType,
} from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Briefcase,
  BookOpen,
  Building2,
  ChevronDown,
  Code2,
  Factory,
  Globe,
  GraduationCap,
  HeartPulse,
  Info,
  Landmark,
  Layers,
  Mail,
  Megaphone,
  Menu,
  PenTool,
  Search,
  ShoppingCart,
  Smartphone,
  Truck,
  UtensilsCrossed,
  X,
  Zap,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

const headerFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

type Icon = ComponentType<{
  size?: number;
  strokeWidth?: number;
  className?: string;
  "aria-hidden"?: boolean;
}>;

type MenuItem = { icon: Icon; name: string; href: string; desc: string };

type MenuConfig = {
  label: string;
  items: MenuItem[];
  feature: {
    eyebrow: string;
    title: string;
    text: string;
    cta: string;
    href: string;
  };
};

const MENUS: Record<string, MenuConfig> = {
  services: {
    label: "Services",
    items: [
      {
        icon: Globe,
        name: "Website Development",
        href: "/services/website-development",
        desc: "Fast, SEO-ready websites built on Next.js and React.",
      },
      {
        icon: Code2,
        name: "Custom Software",
        href: "/services/custom-software-development",
        desc: "Tailored web applications, SaaS platforms, CRM and ERP.",
      },
      {
        icon: Smartphone,
        name: "Mobile Apps",
        href: "/services/mobile-app-development",
        desc: "Native iOS, Android, Flutter and React Native builds.",
      },
      {
        icon: Bot,
        name: "AI Automation",
        href: "/services/ai-automation",
        desc: "Automated workflows that cut manual operational overhead.",
      },
      {
        icon: Megaphone,
        name: "Digital Marketing",
        href: "/services/digital-marketing",
        desc: "Targeted acquisition funnels engineered for measurable ROI.",
      },
      {
        icon: PenTool,
        name: "UI/UX Design",
        href: "/services/ui-ux-design",
        desc: "Clean product interfaces users understand immediately.",
      },
      {
        icon: Search,
        name: "SEO",
        href: "/services/seo-optimization",
        desc: "Technical, local and content search architecture.",
      },
    ],
    feature: {
      eyebrow: "Discovery",
      title: "Not sure where to start?",
      text: "Share your goals and timeline. We will recommend the right architecture and scope.",
      cta: "Book a free call",
      href: "/contact#contact-form",
    },
  },
  industries: {
    label: "Industries",
    items: [
      {
        icon: HeartPulse,
        name: "Healthcare",
        href: "/industries/healthcare",
        desc: "Bookings, patient portals and clinic management systems.",
      },
      {
        icon: Landmark,
        name: "Fintech & Finance",
        href: "/industries/finance-and-fintech",
        desc: "Reporting dashboards, payments and compliance tools.",
      },
      {
        icon: Truck,
        name: "Logistics",
        href: "/industries/logistics-and-operations",
        desc: "Live tracking, dispatch and warehouse inventory.",
      },
      {
        icon: ShoppingCart,
        name: "E-Commerce & Retail",
        href: "/industries/retail-and-ecommerce",
        desc: "High-speed storefronts, catalogues, POS and ERP.",
      },
      {
        icon: GraduationCap,
        name: "Education",
        href: "/industries/education",
        desc: "Learning portals, student CRMs and admissions systems.",
      },
      {
        icon: UtensilsCrossed,
        name: "Hospitality & Travel",
        href: "/industries/hospitality-and-travel",
        desc: "Direct booking engines, reservations and guest CRM.",
      },
      {
        icon: Factory,
        name: "Manufacturing & Exports",
        href: "/industries/manufacturing-and-exports",
        desc: "OEM product catalogues, MOQs and export RFQ portals.",
      },
      {
        icon: Zap,
        name: "Energy & Field Services",
        href: "/industries/energy-and-field-services",
        desc: "Solar quoting, technician dispatch and service tracking.",
      },
    ],
    feature: {
      eyebrow: "Sectors",
      title: "Engineered around your operations",
      text: "Explore all 12 industry playbooks shaped by our production client builds.",
      cta: "Explore all industries",
      href: "/industries",
    },
  },
  company: {
    label: "Company",
    items: [
      {
        icon: Info,
        name: "About Us",
        href: "/about",
        desc: "Our engineering team, delivery model and global hubs.",
      },
      {
        icon: Layers,
        name: "All Services",
        href: "/services",
        desc: "Full overview of web, software, mobile, AI and SEO.",
      },
      {
        icon: Briefcase,
        name: "Projects",
        href: "/projects",
        desc: "22 production builds, SaaS apps and business platforms.",
      },
      {
        icon: Building2,
        name: "Industries",
        href: "/industries",
        desc: "Tailored digital systems across 12 business sectors.",
      },
      {
        icon: BookOpen,
        name: "Blog",
        href: "/blog",
        desc: "Engineering guides on Next.js, custom software and SEO.",
      },
      {
        icon: Mail,
        name: "Contact",
        href: "/contact",
        desc: "Start a conversation about your next build.",
      },
    ],
    feature: {
      eyebrow: "Global delivery",
      title: "Three hubs, one team",
      text: "Direct engineering partnership across South Asia, the Middle East and the UK.",
      cta: "Meet the team",
      href: "/about",
    },
  },
};

const MENU_KEYS = Object.keys(MENUS);

const megaCss = `
@keyframes megaItemIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
.mega-item { animation: megaItemIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) both; }
@media (prefers-reduced-motion: reduce) {
  .mega-item { animation: none; }
}
`;

export default function Navbar() {
  const path = usePathname();
  const [prevPath, setPrevPath] = useState(path);
  const [open, setOpen] = useState<string | null>(null);
  const [mob, setMob] = useState(false);
  const [mobSec, setMobSec] = useState<string | null>("services");
  const [scrolled, setScrolled] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const headerRef = useRef<HTMLElement>(null);

  if (prevPath !== path) {
    setPrevPath(path);
    if (open !== null) setOpen(null);
    if (mob) setMob(false);
  }

  const close = useCallback(() => {
    setOpen(null);
    setMob(false);
  }, []);

  const enterMenu = (k: string) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(k), 75);
  };

  const leaveMenu = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(null), 150);
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpen(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [close]);

  useEffect(() => {
    document.documentElement.style.overflow = mob ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mob]);

  const activeMenu = open ? MENUS[open] : null;
  const isActive = (href: string) =>
    path === href || (href !== "/" && path.startsWith(href));

  return (
    <>
      <style>{megaCss}</style>

      {open && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[54] bg-black/50 backdrop-blur-[2px] transition-opacity duration-200"
          onClick={() => setOpen(null)}
        />
      )}

      <header
        ref={headerRef}
        onMouseLeave={leaveMenu}
        className={`${headerFont.className} fixed inset-x-0 top-0 z-[55] border-b text-white transition-[background-color,border-color,box-shadow] duration-200 ${
          scrolled || open || mob
            ? "border-white/15 bg-[#040B18]/96 shadow-[0_12px_32px_rgba(2,5,11,0.45)] backdrop-blur-xl"
            : "border-white/10 bg-[#040B18]/85 backdrop-blur-md"
        }`}
      >
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between gap-8 px-4 sm:px-6 lg:h-[68px] lg:px-12"
        >
          {/* Zone 1: Brand Wordmark */}
          <Link
            href="/"
            aria-label="Devntom Solutions home"
            onClick={close}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-[2px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            <Image
              src="/sign.png"
              alt=""
              width={28}
              height={28}
              priority
              className="h-7 w-7 shrink-0 object-contain"
            />
            <span className="text-[17px] font-semibold tracking-[-0.02em] text-white sm:text-lg">
              Devntom{" "}
              <span className="font-normal text-[#93C5FD]">Solutions</span>
            </span>
          </Link>

          {/* Zone 2: Clean Single-Line Nav Links (5 concise top-level items) */}
          <ul className="hidden items-center gap-7 text-sm font-medium text-slate-200 lg:flex">
            {MENU_KEYS.map((k) => {
              const expanded = open === k;
              return (
                <li key={k} onMouseEnter={() => enterMenu(k)} className="shrink-0">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`mega-${k}`}
                    onClick={() => setOpen(expanded ? null : k)}
                    className={`group inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 py-1 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                      expanded ? "text-white" : "text-slate-200 hover:text-white"
                    }`}
                  >
                    <span
                      className={`relative py-1.5 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:bg-[#38BDF8] after:transition-transform after:duration-200 ${
                        expanded ? "after:scale-x-100" : "after:scale-x-0 group-hover:after:scale-x-100"
                      }`}
                    >
                      {MENUS[k].label}
                    </span>
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        expanded ? "rotate-180 text-[#38BDF8]" : "text-slate-400"
                      }`}
                      aria-hidden={true}
                    />
                  </button>
                </li>
              );
            })}

            {[
              ["Projects", "/projects"],
              ["Blog", "/blog"],
            ].map(([label, href]) => {
              const current = isActive(href);
              return (
                <li key={href} onMouseEnter={() => setOpen(null)} className="shrink-0">
                  <Link
                    href={href}
                    aria-current={current ? "page" : undefined}
                    className={`group relative inline-flex min-h-[40px] items-center whitespace-nowrap shrink-0 py-1 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                      current ? "text-white" : "text-slate-200 hover:text-white"
                    }`}
                  >
                    <span
                      className={`relative py-1.5 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:bg-[#38BDF8] after:transition-transform after:duration-200 ${
                        current ? "after:scale-x-100" : "after:scale-x-0 group-hover:after:scale-x-100"
                      }`}
                    >
                      {label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
          <div className="flex shrink-0 items-center gap-2.5">
            <Link
              href="/contact#contact-form"
              className="group hidden min-h-[40px] items-center gap-2 whitespace-nowrap shrink-0 rounded-[3px] border border-white bg-white px-5 py-2 text-[13px] font-semibold tracking-[-0.01em] text-[#050E1F] transition-colors duration-150 hover:border-[#38BDF8] hover:bg-[#007BFF] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#040B18] sm:inline-flex"
            >
              Book a call
              <ArrowUpRight
                size={15}
                className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden={true}
              />
            </Link>

            <button
              type="button"
              onClick={() => setMob((v) => !v)}
              aria-expanded={mob}
              aria-controls="mobile-menu"
              aria-label={mob ? "Close menu" : "Open menu"}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] border border-white/20 bg-white/[0.04] text-white transition-colors hover:border-[#38BDF8] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] lg:hidden"
            >
              {mob ? (
                <X size={20} aria-hidden={true} />
              ) : (
                <Menu size={20} aria-hidden={true} />
              )}
            </button>
          </div>
        </nav>

        {/* Desktop Mega Panel */}
        {activeMenu && open && (
          <div
            id={`mega-${open}`}
            key={open}
            className="hidden border-t border-white/15 bg-[#040B18]/98 lg:block"
            onMouseEnter={() => clearTimeout(timer.current)}
          >
            <div className="mx-auto grid w-full max-w-[1400px] grid-cols-12 gap-8 px-12 py-8">
              <ul className="col-span-8 grid grid-cols-2 gap-x-4 gap-y-1.5">
                {activeMenu.items.map((item, idx) => (
                  <li
                    key={item.name}
                    className="mega-item"
                    style={{ animationDelay: `${idx * 35}ms` }}
                  >
                    <Link
                      href={item.href}
                      onClick={close}
                      className="group flex gap-3.5 rounded-[4px] border border-transparent p-3.5 transition-colors hover:border-white/10 hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] border border-white/15 bg-[#0B1F3B] text-[#38BDF8] transition-colors group-hover:border-[#38BDF8]/50 group-hover:bg-[#007BFF]/25">
                        <item.icon
                          size={19}
                          strokeWidth={1.8}
                          aria-hidden={true}
                        />
                      </span>
                      <span className="min-w-0">
                        <span className="flex items-center gap-1.5 text-sm font-semibold text-white">
                          {item.name}
                          <ArrowUpRight
                            size={14}
                            className="-translate-x-1 text-[#38BDF8] opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100"
                            aria-hidden={true}
                          />
                        </span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-slate-300">
                          {item.desc}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div
                className="mega-item col-span-4 flex flex-col justify-between rounded-[4px] border border-[#38BDF8]/30 p-7"
                style={{
                  background: "linear-gradient(155deg, #09265C 0%, #0050BD 100%)",
                  animationDelay: "80ms",
                }}
              >
                <div>
                  <p className="text-xs font-semibold text-[#93C5FD]">
                    {activeMenu.feature.eyebrow}
                  </p>
                  <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight text-white">
                    {activeMenu.feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                    {activeMenu.feature.text}
                  </p>
                </div>

                <Link
                  href={activeMenu.feature.href}
                  onClick={close}
                  className="group mt-6 inline-flex min-h-[44px] w-fit items-center gap-2 whitespace-nowrap rounded-[3px] bg-white px-5 py-2.5 text-sm font-semibold text-[#050E1F] transition-colors hover:bg-[#050E1F] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {activeMenu.feature.cta}
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden={true}
                  />
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Drawer */}
      <div
        id="mobile-menu"
        data-lenis-prevent
        className={`${headerFont.className} fixed inset-x-0 bottom-0 top-16 z-[53] overflow-y-auto bg-[#040B18] px-5 pb-10 pt-4 text-white transition-[opacity,visibility] duration-200 lg:hidden ${
          mob ? "visible opacity-100" : "pointer-events-none invisible opacity-0"
        }`}
      >
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {MENU_KEYS.map((k) => {
            const sectionOpen = mobSec === k;
            return (
              <li key={k}>
                <button
                  type="button"
                  aria-expanded={sectionOpen}
                  onClick={() => setMobSec(sectionOpen ? null : k)}
                  className="flex min-h-[52px] w-full items-center justify-between py-3.5 text-lg font-semibold text-white"
                >
                  <span>{MENUS[k].label}</span>
                  <ChevronDown
                    size={18}
                    className={`transition-transform duration-200 ${
                      sectionOpen ? "rotate-180 text-[#38BDF8]" : "text-slate-400"
                    }`}
                    aria-hidden={true}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-200 ${
                    sectionOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <ul className="overflow-hidden pb-2">
                    {MENUS[k].items.map((item) => (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          onClick={close}
                          tabIndex={sectionOpen ? 0 : -1}
                          className="flex min-h-[44px] items-center gap-3 rounded-[3px] px-2 py-2 text-sm font-medium text-[#CFE2FF] transition-colors hover:bg-white/[0.06] hover:text-white"
                        >
                          <item.icon
                            size={17}
                            className="shrink-0 text-[#38BDF8]"
                            aria-hidden={true}
                          />
                          <span>{item.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}

          {[
            ["Projects", "/projects"],
            ["Blog", "/blog"],
            ["Contact", "/contact"],
          ].map(([label, href]) => (
            <li key={href}>
              <Link
                href={href}
                onClick={close}
                className="flex min-h-[52px] items-center justify-between py-3.5 text-lg font-semibold text-white hover:text-[#93C5FD]"
              >
                <span>{label}</span>
                <ArrowUpRight size={16} className="text-slate-400" aria-hidden={true} />
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/contact#contact-form"
          onClick={close}
          className="mt-6 flex min-h-[48px] items-center justify-center gap-2 rounded-[3px] bg-white px-6 text-sm font-semibold text-[#050E1F] transition-colors hover:bg-[#007BFF] hover:text-white"
        >
          Book a call <ArrowUpRight size={17} aria-hidden={true} />
        </Link>

        <div className="mt-6 flex flex-col items-center gap-2 text-sm text-[#93C5FD]">
          <a
            href="tel:+923256036838"
            className="inline-flex min-h-[44px] items-center font-medium text-white underline decoration-[#38BDF8] underline-offset-4"
          >
            Call +92 325 6036838
          </a>
          <a
            href="https://wa.me/923256036838"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 underline decoration-[#34D399] underline-offset-4"
          >
            <FaWhatsapp size={15} className="text-[#34D399]" aria-hidden={true} />
            WhatsApp +92 325 6036838
          </a>
          <a
            href="mailto:info@devntomsolutions.com"
            className="inline-flex min-h-[44px] items-center underline decoration-white/30 underline-offset-4"
          >
            info@devntomsolutions.com
          </a>
        </div>
      </div>
    </>
  );
}
