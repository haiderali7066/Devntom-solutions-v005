import type { Metadata } from "next";
import UIUXDesignClient from "./UiUxDesignClient";
import { SITE, BRAND, serviceGraph, toJsonLdScript } from "@/lib/seo-schema";

const PATH = "/services/ui-ux-design";
const PAGE_URL = `${SITE}${PATH}`;

export const metadata: Metadata = {
  title: "UI/UX Design & Product Strategy Services",
  description:
    "Research-led UI/UX design, interactive Figma prototypes, usability audits and scalable design systems for web and mobile products in Pakistan, Saudi Arabia, the UK and worldwide.",
  alternates: { canonical: PATH },
  openGraph: {
    title: `UI/UX Design & Product Strategy Services | ${BRAND}`,
    description:
      "Research-led interfaces, wireframes, Figma design systems and interactive prototypes engineered for usability and conversion.",
    url: PAGE_URL,
    siteName: BRAND,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${SITE}/images/ui-ux-design-og.jpg`,
        width: 1200,
        height: 630,
        alt: "UI/UX Design Services by Devntom Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `UI/UX Design & Product Strategy Services | ${BRAND}`,
    description: "Research-led UI/UX design, design systems and interactive Figma prototypes.",
    images: [`${SITE}/images/ui-ux-design-og.jpg`],
  },
  keywords: [
    "UI UX design services",
    "UI UX design agency",
    "product design agency",
    "Figma design systems",
    "interactive prototyping",
    "UX audit and redesign",
    "web and mobile UI design",
    "UI UX agency Lahore",
    "UI UX design Saudi Arabia",
  ],
};

const faqs = [
  ["What is the difference between UI and UX design?", "UX design is how a product works and feels: research, structure and flows. UI design is how it looks: layout, colour, typography and components. We do both together so they support each other."],
  ["How long does a design project take?", "A focused website or app design often takes a few weeks. Larger products and design systems take longer. You get a clear schedule after discovery."],
  ["Will you design for mobile and desktop?", "Yes. We design responsive layouts for every screen size, starting with the smallest, and test them in prototypes."],
  ["Do you hand off to developers?", "Yes. You receive organised Figma files, a component library and specs, and our developers can build the design for you."],
  ["Can you redesign an existing product?", "Yes. We start with a UX audit to find what is hurting usability and conversion, then redesign the parts that matter most."],
] as const;

const jsonLd = serviceGraph({
  path: PATH,
  name: "UI/UX Design Services",
  serviceType: "UI/UX Design & Product Strategy",
  description:
    "User research, wireframing, Figma design systems, interactive prototyping and usability testing engineered by Devntom Solutions.",
  offerings: [
    "User Research & Journey Mapping",
    "Wireframes & Information Architecture",
    "Web & Mobile Interface Design",
    "Figma Design Systems & Tokens",
    "Usability Testing & UX Audits",
  ],
  faqs,
});

export default function UIUXDesignPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLdScript(jsonLd) }}
      />
      <UIUXDesignClient />
    </>
  );
}