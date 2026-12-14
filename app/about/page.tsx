import type { Metadata } from "next";
import AboutClient from "./AboutClient";
import {
  SITE,
  BRAND,
  SPEAKABLE_SPEC,
  breadcrumbList,
  faqPageNode,
  toJsonLdScript,
} from "@/lib/seo-schema";

const URL = `${SITE}/about`;
const TITLE = "About Us";
const DESC =
  "Devntom Solutions designs and builds websites, custom software, mobile apps, AI automation and SEO systems for businesses worldwide, from hubs in Lahore, Riyadh and London.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "about Devntom Solutions",
    "software engineering company Lahore Riyadh London",
    "full-stack digital agency Pakistan Saudi Arabia UK",
    "fixed-scope web and software development team",
    "source code ownership software agency",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    title: `${TITLE} | ${BRAND}`,
    description: DESC,
    url: URL,
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "About Devntom Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | ${BRAND}`,
    description: DESC,
    images: ["/og.png"],
  },
};

const aboutFaqs = [
  [
    "How is Devntom Solutions structured across Lahore, Riyadh, and London?",
    "Our engineering, design, and technical SEO teams collaborate across time zones from Lahore (PKT), Riyadh (AST), and London (GMT/BST), giving clients overlapping business-hour communication and one unified delivery team.",
  ],
  [
    "Do clients own the source code and cloud accounts after launch?",
    "Yes. Clients receive full ownership of Git repositories, Figma design files, domains, hosting accounts, and production databases from day one with no vendor lock-in.",
  ],
  [
    "Do you outsource work to unvetted third-party contractors?",
    "No. Every product is designed, coded, QA-tested, and shipped by Devntom's own in-house engineering and growth specialists.",
  ],
  [
    "How do you prevent scope creep or surprise invoices?",
    "Every engagement begins with a short written specification covering features, edge cases, milestones, and fixed pricing before engineering starts, backed by weekly staging demos.",
  ],
  [
    "Can we start with a small pilot before committing to a larger roadmap?",
    "Yes. Many clients begin with a website redesign, UX audit, or phase-one MVP and expand into custom software, AI automation, or SEO once the first release proves value.",
  ],
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${URL}#webpage`,
      name: `${TITLE} | ${BRAND}`,
      url: URL,
      description: DESC,
      isPartOf: { "@id": `${SITE}/#website` },
      mainEntity: { "@id": `${SITE}/#organization` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      speakable: SPEAKABLE_SPEC,
    },
    breadcrumbList(
      [
        ["Home", SITE],
        ["About", URL],
      ],
      `${URL}#breadcrumb`
    ),
    faqPageNode(aboutFaqs, `${URL}#faq`),
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdScript(jsonLd) }} />
      <AboutClient faqs={aboutFaqs} />
    </>
  );
}
