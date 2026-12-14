import type { Metadata } from "next";
import CustomSoftwareClient from "./CustomSoftwareDevelopmentClient";
import { SITE, BRAND, serviceGraph, toJsonLdScript } from "@/lib/seo-schema";

const PATH = "/services/custom-software-development";
const PAGE_URL = `${SITE}${PATH}`;
const TITLE = "Custom Software Development Services";
const DESC =
  "Custom software development services by Devntom Solutions: SaaS platforms, CRM, ERP, client portals and API integrations engineered for teams in Pakistan, Saudi Arabia, the UK and worldwide.";

const faqs = [
  ["What are custom software development services?", "They cover designing, building and maintaining software made for one business instead of buying a ready-made product. It is shaped around your workflows, your data and your goals, and you own the result."],
  ["When should I choose custom software instead of off-the-shelf tools?", "When ready-made tools force you to change how you work, when you pay for features you do not use, or when your processes are what make your business different. If an existing tool fits well, we will tell you."],
  ["How much does custom software development cost?", "It depends on scope, users, integrations, design and timeline, so we do not publish fixed prices. After a short consultation we send a clear proposal with deliverables, a timeline and a price. Building in phases helps you control spend."],
  ["Do you work with startups and small businesses?", "Yes. For startups we usually start with a focused first release. For small businesses we often replace spreadsheets and manual steps with one simple system that can grow."],
  ["Can you build CRM and ERP systems?", "Yes. We build custom CRM and ERP software, as well as workflow automation, portals, internal tools and SaaS platforms, and connect them to the tools you already use."],
  ["Can you modernize our existing software?", "Yes. We review what you have, keep what works and move the rest to a modern platform in stages, so the business keeps running during the change."],
  ["Can we outsource custom software development to you?", "Yes. Many clients hand us the whole project, from discovery to launch and support, while others use us to extend their own team. We agree who does what in the proposal."],
  ["Who owns the code and the data?", "You do. We agree this in writing at the start, and we document the system so it is not dependent on us."],
  ["Do you support the software after launch?", "Yes. We offer maintenance and support covering monitoring, updates, fixes and new features."],
  ["Where do you work?", "We have teams in Lahore, Riyadh and London and work with businesses worldwide, using video calls and shared tools to keep projects moving."],
] as const;

const jsonLd = serviceGraph({
  path: PATH,
  name: TITLE,
  serviceType: "Custom software development",
  description: DESC,
  offerings: [
    "SaaS Product Engineering",
    "Custom CRM & ERP Systems",
    "Internal Operations & Portals",
    "Legacy Software Modernization",
    "API & Third-Party System Integrations",
  ],
  faqs,
});

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "custom software development",
    "custom software development company Pakistan",
    "custom software development Lahore",
    "SaaS development company",
    "CRM and ERP development",
    "software development company Saudi Arabia",
    "bespoke software UK",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: `${TITLE} | ${BRAND}`,
    description: DESC,
    url: PAGE_URL,
    siteName: BRAND,
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Custom software by Devntom Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | ${BRAND}`,
    description: DESC,
    images: ["/og.png"],
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLdScript(jsonLd) }}
      />
      <CustomSoftwareClient faqs={faqs} />
    </>
  );
}
