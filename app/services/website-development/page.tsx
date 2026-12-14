import type { Metadata } from "next";
import WebsiteDevelopmentClient from "./WebsiteDevelopmentClient";
import { SITE, BRAND, serviceGraph, toJsonLdScript } from "@/lib/seo-schema";

const PATH = "/services/website-development";
const PAGE_URL = `${SITE}${PATH}`;

export const metadata: Metadata = {
  title: "Website Development Services",
  description:
    "Devntom Solutions builds fast, conversion-focused Next.js and React websites, e-commerce stores and web portals for businesses in Lahore, Riyadh, London and worldwide.",
  alternates: { canonical: PATH },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: BRAND,
    title: `Website Development Services | ${BRAND}`,
    description:
      "Custom website development for businesses, startups and enterprises, built for speed, Core Web Vitals, SEO and conversion.",
    images: [
      {
        url: `${SITE}/images/website-development-og.jpg`,
        width: 1200,
        height: 630,
        alt: "Custom Website Development Services by Devntom Solutions",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `Website Development Services | ${BRAND}`,
    description:
      "Custom Next.js and React websites engineered for speed, SEO and measurable business growth.",
    images: [`${SITE}/images/website-development-og.jpg`],
  },
  keywords: [
    "website development company",
    "website development services",
    "website development company Pakistan",
    "website development company Lahore",
    "website development company Riyadh",
    "website development company London",
    "custom website development",
    "Next.js development agency",
    "ecommerce website development",
  ],
  category: "Technology",
};

const faqs = [
  ["What types of websites do you build?", "Company sites, e-commerce stores, landing pages, CMS-driven sites, portals and web apps. If it runs in a browser, we can build it."],
  ["Which technologies do you use?", "Mainly Next.js, React, TypeScript and Tailwind CSS, with a CMS or backend chosen to suit the project."],
  ["Will my website be fast and mobile friendly?", "Yes. Speed and responsive design are part of every build, and we test on real devices and browsers before launch."],
  ["Is SEO included?", "The technical foundations are: clean structure, metadata, structured data and speed. Ongoing content and ranking work is available as our SEO service."],
  ["Can I edit the content myself?", "Yes. We add a CMS or admin panel where it makes sense, so your team can update pages without a developer."],
  ["Can you redesign my existing website?", "Yes. We audit what you have, keep what works and rebuild what holds you back."],
  ["How long does a website take?", "It depends on scope. After a short discovery step we send a clear quote with deliverables and a timeline."],
  ["Do you support the site after launch?", "Yes. Support and growth is the last step of our process, covering fixes, improvements and monitoring."],
] as const;

const jsonLd = serviceGraph({
  path: PATH,
  name: "Website Development Services",
  serviceType: "Custom Website Development",
  description:
    "Custom website development services for businesses, startups, and enterprises, focused on Next.js performance, responsive UI/UX, search visibility, and conversion.",
  offerings: [
    "Business & Corporate Websites",
    "Next.js & React Web Applications",
    "E-Commerce Storefronts",
    "CMS & Admin Portals",
    "Website Redesign & Speed Optimization",
  ],
  faqs,
});

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLdScript(jsonLd) }}
      />
      <WebsiteDevelopmentClient />
    </>
  );
}
