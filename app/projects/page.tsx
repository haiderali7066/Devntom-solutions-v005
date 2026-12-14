import type { Metadata } from "next";
import ProjectsClient from "./ProjectsClient";
import { projects } from "./projects";
import {
  SITE,
  BRAND,
  SPEAKABLE_SPEC,
  breadcrumbList,
  faqPageNode,
  toJsonLdScript,
} from "@/lib/seo-schema";

const URL = `${SITE}/projects`;
const TITLE = "Our Projects & Case Studies";
const DESC = `Explore ${projects.length} live Devntom Solutions builds across Next.js websites, e-commerce with ERP/POS, and custom SaaS, CRM, and clinic software.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "Devntom Solutions projects",
    "live SaaS and CRM portfolio",
    "Dentlynk dental clinic software",
    "Inventoven wholesale inventory SaaS",
    "Khas Pure Food ecommerce ERP POS",
    "Next.js websites and web apps showcase",
  ],
  alternates: { canonical: "/projects" },
  openGraph: {
    title: `${TITLE} | ${BRAND}`,
    description: DESC,
    url: URL,
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Devntom Solutions project portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | ${BRAND}`,
    description: DESC,
    images: ["/og.png"],
  },
};

const projectFaqs = [
  [
    "Are the websites and SaaS platforms listed here actually live?",
    "Yes. Every project card opens the live production domain or deployment directly so you can test loading speed, layout clarity, and real user flows yourself.",
  ],
  [
    "What custom software and SaaS products has Devntom shipped?",
    "Verified live software includes Dentlynk (dental clinic SaaS), Inventoven (wholesale inventory SaaS), Travel Agency CRM, Money Manager (freelancer & household finance), and Khas Pure Food's online store coupled with a custom admin ERP and POS.",
  ],
  [
    "Do you also build internal portals or NDA projects that are not publicly listed?",
    "Yes. Enterprise CRMs, internal operational dashboards, and partner products under strict non-disclosure agreements are omitted from public listings, though redacted architecture walk-throughs can be shared on a scoping call.",
  ],
  [
    "Can we request a similar build tailored to our industry and budget?",
    "Yes. Mention any reference project from this page—such as Khas Pure Food for ERP/POS e-commerce or Dentlynk for multi-role SaaS—when reaching out on /contact or WhatsApp (+92 325 6036838), and we will scope an original build around your operations.",
  ],
  [
    "Do clients receive full ownership of code and domains on custom builds?",
    "Yes. Every repository, database schema, Figma component file, and deployment account transfers under your business's name.",
  ],
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${URL}#webpage`,
      name: `${TITLE} | ${BRAND}`,
      url: URL,
      description: DESC,
      isPartOf: { "@id": `${SITE}/#website` },
      about: { "@id": `${SITE}/#organization` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      speakable: SPEAKABLE_SPEC,
    },
    {
      "@type": "ItemList",
      name: "Devntom Solutions Client Portfolio",
      numberOfItems: projects.length,
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `${p.title} — ${p.industry ?? p.category}`,
        url: p.url ?? `${URL}#project-${p.slug}`,
      })),
    },
    breadcrumbList(
      [
        ["Home", SITE],
        ["Projects", URL],
      ],
      `${URL}#breadcrumb`
    ),
    faqPageNode(projectFaqs, `${URL}#faq`),
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdScript(jsonLd) }} />
      <ProjectsClient
        projects={projects}
        faqs={projectFaqs}
      />
    </>
  );
}
