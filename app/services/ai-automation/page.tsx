import type { Metadata } from "next";
import AiAutomationClient from "./AiAutomationClient";
import { SITE, BRAND, serviceGraph, toJsonLdScript } from "@/lib/seo-schema";

const PATH = "/services/ai-automation";
const PAGE_URL = `${SITE}${PATH}`;

export const metadata: Metadata = {
  title: "AI Automation & Workflow Engineering Services",
  description:
    "Automate business workflows with grounded AI assistants, WhatsApp and CRM chatbots, and custom automation pipelines. Devntom Solutions serves businesses in Pakistan, Saudi Arabia, the UK and worldwide.",
  keywords: [
    "AI automation services",
    "AI automation company",
    "AI workflow automation",
    "business process automation",
    "AI chatbot development",
    "WhatsApp AI assistant",
    "n8n Zapier Make automation",
    "AI automation Pakistan",
    "AI automation Saudi Arabia",
    "AI automation UK",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: `AI Automation & Workflow Engineering | ${BRAND}`,
    description:
      "Transform operations with grounded AI chatbots, workflow automation pipelines and CRM integrations.",
    url: PAGE_URL,
    siteName: BRAND,
    type: "website",
    locale: "en_GB",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "AI automation services by Devntom Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `AI Automation & Workflow Engineering | ${BRAND}`,
    description:
      "Build reliable business operations with grounded AI agents, workflow automation and API integrations.",
    images: ["/og.png"],
  },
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
  category: "technology",
};

const faqs = [
  ["What can an AI chatbot do for my business?", "Answer common questions, qualify leads, book appointments, check order status and hand over to your team when needed, on your website, WhatsApp and other channels."],
  ["Will the chatbot give wrong answers?", "We ground answers in your own content and set clear limits on what it can say. When it is unsure, it says so and hands over to a person. We also review real conversations after launch."],
  ["Which AI models and tools do you use?", "We choose what fits the job: models from OpenAI or Anthropic, and tools such as n8n, Zapier, Make or custom code. You are not tied to one vendor."],
  ["Can it connect to our CRM and other systems?", "Yes. If a tool has an API or a standard integration, we can usually connect it: CRMs, calendars, helpdesks, spreadsheets, payments and email."],
  ["Which channels are supported?", "Website chat, WhatsApp Business, Instagram and Facebook messaging, Telegram, Slack, Teams and email. We confirm the best mix for your customers."],
  ["Can customers still reach a human?", "Always. Handover rules are part of the design, and your team sees the full conversation when they take over."],
  ["Is our data safe?", "We limit what data the bot can see, protect keys and credentials, and agree with you in advance what is stored and for how long."],
  ["How long does it take and what does it cost?", "It depends on scope. After a short discovery call we send a clear quote with deliverables and a timeline."],
] as const;

const jsonLd = serviceGraph({
  path: PATH,
  name: "AI Automation Services",
  serviceType: "AI automation and chatbot development",
  description:
    "AI workflow automation, grounded knowledge assistants, WhatsApp Business chatbots, and CRM/ERP system integrations engineered by Devntom Solutions.",
  offerings: [
    "AI Customer Support & Lead Qualification Chatbots",
    "WhatsApp Business & Omnichannel AI Assistants",
    "Workflow Automation (n8n, Make, Zapier & Custom APIs)",
    "Document Extraction & Internal Operations Agents",
    "CRM, Calendar & Helpdesk Integrations",
  ],
  faqs,
});

export default function AiAutomationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLdScript(jsonLd) }}
      />
      <AiAutomationClient />
    </>
  );
}
