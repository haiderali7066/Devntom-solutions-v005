import type { Metadata } from "next";
import ServicesClient from "./ServicesClient";
import { SITE, BRAND, SPEAKABLE_SPEC, breadcrumbList, faqPageNode, toJsonLdScript } from "@/lib/seo-schema";

const URL = `${SITE}/services`;

export const metadata: Metadata = {
  title: "Web, Software, Mobile App, AI & SEO Services",
  description:
    "Explore Devntom Solutions' seven services: website development, custom software, mobile apps, AI automation, digital marketing, UI/UX design and SEO for Pakistan, Saudi Arabia, the UK and global teams.",
  keywords: [
    "full-stack technology and digital services",
    "website and custom software development",
    "SaaS mobile app and AI automation partner",
    "integrated UI/UX design and SEO services",
    "Devntom Solutions capabilities",
  ],
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    url: URL,
    title: `Our Services | ${BRAND}`,
    description: "One team, seven services: websites, custom software, apps, AI automation, design, marketing and SEO.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Devntom Solutions services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Our Services | ${BRAND}`,
    description: "One team, seven services: websites, custom software, apps, AI automation, design, marketing and SEO.",
    images: ["/og.png"],
  },
};

const items: [string, string][] = [
  ["Website Development", "website-development"],
  ["Custom Software Development", "custom-software-development"],
  ["Mobile App Development", "mobile-app-development"],
  ["AI Automation", "ai-automation"],
  ["Digital Marketing", "digital-marketing"],
  ["UI/UX Design", "ui-ux-design"],
  ["SEO Optimization", "seo-optimization"],
];

const faqs = [
  ["Do I have to buy several services together?", "No. Each service works on its own. Many clients combine them because a website, design, SEO and marketing reinforce each other."],
  ["Which service should I start with?", "Use the finder above, or book a short call. We recommend the smallest set of services that gets you to your goal."],
  ["Do you work with clients outside Pakistan?", "Yes. We have offices in Lahore, Riyadh and London and work with clients around the world."],
  ["How do projects and pricing work?", "After a discovery call we send a fixed scope, timeline and quote, so you know what you are getting before work starts."],
  ["Do you offer support after launch?", "Yes. Every service includes the option of ongoing support, monitoring and improvements."],
] as const;

const ld = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${URL}#page`,
      url: URL,
      name: `Services | ${BRAND}`,
      isPartOf: { "@id": `${SITE}/#website` },
      about: { "@id": `${SITE}/#organization` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      speakable: SPEAKABLE_SPEC,
    },
    {
      "@type": "ItemList",
      "@id": `${URL}#list`,
      name: `${BRAND} Services`,
      itemListElement: items.map(([name, slug], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        url: `${URL}/${slug}`,
      })),
    },
    breadcrumbList(
      [
        ["Home", SITE],
        ["Services", URL],
      ],
      `${URL}#breadcrumb`
    ),
    faqPageNode(faqs, `${URL}#faq`),
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdScript(ld) }} />
      <ServicesClient />
    </>
  );
}