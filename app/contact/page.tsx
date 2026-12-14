import type { Metadata } from "next";
import ContactClient from "./ContactClient";
import {
  SITE,
  BRAND,
  SPEAKABLE_SPEC,
  breadcrumbList,
  faqPageNode,
  toJsonLdScript,
} from "@/lib/seo-schema";

const URL = `${SITE}/contact`;
const TITLE = "Contact Us";
const DESC =
  "Tell us about your website, custom software, mobile app, AI automation or SEO project. Email, call or WhatsApp our teams in Lahore, Riyadh and London.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "contact Devntom Solutions",
    "software development quote Pakistan Saudi UK",
    "hire Next.js and custom software team",
    "WhatsApp web development agency +92 325 6036838",
    "book software consultation Lahore Riyadh London",
  ],
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `${TITLE} | ${BRAND}`,
    description: DESC,
    url: URL,
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Contact Devntom Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | ${BRAND}`,
    description: DESC,
    images: ["/og.png"],
  },
};

const contactFaqs = [
  [
    "How soon will you reply?",
    "We read every message and reply by email within one business day. For urgent launch timelines or quick questions, WhatsApp (+92 325 6036838) is the fastest way to reach us.",
  ],
  [
    "Do I need a detailed brief?",
    "No. A few lines about your business, what is slowing down growth, and any reference links are enough. We help structure the technical scope during discovery.",
  ],
  [
    "Is the first conversation free?",
    "Yes. Talking through your goals, recommended stack, and rough budget range costs nothing and comes with zero obligation.",
  ],
  [
    "Can we talk on a call?",
    "Of course. Mention your preferred window and time zone in the form—or call +92 325 6036838 (PK/Global) or +966 583 408034 (KSA) directly.",
  ],
  [
    "Do you work with clients outside Pakistan?",
    "Yes. We operate hubs in Lahore, Riyadh, and London and collaborate remotely with businesses across North America, Europe, and the GCC.",
  ],
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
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
        ["Contact", URL],
      ],
      `${URL}#breadcrumb`
    ),
    faqPageNode(contactFaqs, `${URL}#faq`),
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdScript(jsonLd) }} />
      <ContactClient faqs={contactFaqs} />
    </>
  );
}
