import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import { SITE, SPEAKABLE_SPEC, faqPageNode, toJsonLdScript } from "@/lib/seo-schema";

export const metadata: Metadata = {
  title: {
    absolute: "Website, Software, Mobile App & AI Development Company | Devntom Solutions",
  },
  description:
    "Devntom Solutions builds fast websites, custom software, mobile apps, AI automation, UI/UX design and SEO systems for businesses in Lahore, Riyadh, London and worldwide.",
  keywords: [
    "Devntom Solutions",
    "custom software and web development company",
    "full-stack digital engineering partner",
    "Next.js website development agency",
    "SaaS CRM ERP development company",
    "AI workflow automation agency",
    "Lahore Riyadh London software studio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE,
    title: "Devntom Solutions | Where Systems Become Strategy",
    description: "Websites, custom software, mobile apps, AI automation and SEO engineered as one connected system.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Devntom Solutions digital systems" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website, Software, Mobile App & AI Development | Devntom Solutions",
    description: "Websites, custom software, mobile apps, AI automation and SEO engineered as one connected system.",
    images: ["/og.png"],
  },
};

const homeFaqs = [
  [
    "What does Devntom Solutions build?",
    "Websites, custom software (web apps, SaaS, CRM, ERP), mobile apps, AI automation, UI/UX design, digital marketing and SEO, all delivered by one team.",
  ],
  [
    "Which technologies do you use?",
    "Mainly Next.js, React, Node.js, Python, AI/ML frameworks and cloud infrastructure. We choose the stack that fits your goals rather than forcing one.",
  ],
  [
    "How much will my project cost?",
    "It depends on scope. After a short discovery step we send a clear quote with deliverables and a timeline, so there are no surprises.",
  ],
  [
    "How does a project start?",
    "Send us your idea through the form or book a call. We then follow our six-step process, beginning with discovery and strategy.",
  ],
  [
    "Will my website be ready for search engines?",
    "Yes. We build with clean metadata, structured data, fast loading and mobile performance in mind from the first release.",
  ],
  [
    "Do you support projects after launch?",
    "Yes. Support and growth is the final step of our process, covering fixes, improvements and search growth after launch.",
  ],
  [
    "Where do you work?",
    "We have offices in Lahore, Riyadh and London, and we work with clients around the world.",
  ],
] as const;

const serviceLinks = [
  ["Website Development", "/services/website-development"],
  ["Custom Software Development", "/services/custom-software-development"],
  ["Mobile App Development", "/services/mobile-app-development"],
  ["AI Automation", "/services/ai-automation"],
  ["Digital Marketing", "/services/digital-marketing"],
  ["UI/UX Design", "/services/ui-ux-design"],
  ["SEO Optimization", "/services/seo-optimization"],
] as const;

const pageLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE}/#webpage`,
      url: SITE,
      name: "Website, Software, Mobile App & AI Development Company | Devntom Solutions",
      description:
        "Devntom Solutions builds fast websites, custom software, mobile apps, AI automation, UI/UX design and SEO systems for businesses in Lahore, Riyadh, London and worldwide.",
      isPartOf: { "@id": `${SITE}/#website` },
      about: { "@id": `${SITE}/#organization` },
      speakable: SPEAKABLE_SPEC,
      inLanguage: "en",
    },
    {
      "@type": "ItemList",
      "@id": `${SITE}/#services-list`,
      name: "Core Technology & Digital Services",
      itemListElement: serviceLinks.map(([name, path], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        url: `${SITE}${path}`,
      })),
    },
    faqPageNode(homeFaqs, `${SITE}/#faq`),
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLdScript(pageLd) }}
      />
      <HomeClient />
    </>
  );
}
