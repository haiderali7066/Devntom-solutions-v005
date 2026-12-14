import type { Metadata } from "next";
import MobileAppDevelopmentClient from "./MobileAppDevelopmentClient";
import { SITE, BRAND, serviceGraph, toJsonLdScript } from "@/lib/seo-schema";

const PATH = "/services/mobile-app-development";
const URL = `${SITE}${PATH}`;

export const metadata: Metadata = {
  title: "Mobile App Development Company: iOS and Android Apps",
  description:
    "Devntom Solutions designs and builds fast, secure iOS, Android and Flutter mobile apps with backend APIs, admin dashboards and App Store launch included. Offices in Lahore, Riyadh and London.",
  keywords: [
    "mobile app development company",
    "iOS app development",
    "Android app development",
    "Flutter app development",
    "React Native app development",
    "mobile app development Pakistan",
    "mobile app development Saudi Arabia",
    "app development agency London",
    "MVP app development",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: URL,
    siteName: BRAND,
    title: `Mobile App Development | ${BRAND}`,
    description: "iOS, Android and cross-platform mobile apps with secure backends, admin portals and store launch.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Mobile app development by Devntom Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Mobile App Development | ${BRAND}`,
    description: "iOS, Android and cross-platform mobile apps with secure backends and store launch.",
    images: ["/og.png"],
  },
};

const faqs = [
  ["How much does a mobile app cost?", "It depends on features, platforms and integrations. After a short discovery call we send a fixed quote with deliverables and a timeline."],
  ["How long does it take to build an app?", "A focused first version often takes a few months. Larger products take longer. You get a dated roadmap before we start."],
  ["Should I build for iOS, Android or both?", "Many products start cross-platform with Flutter or React Native to reach both stores quickly. We recommend the right approach after learning your goals."],
  ["Do you build the backend too?", "Yes. We build the secure APIs, database and admin dashboard your app needs, so one team owns the whole system."],
  ["Will you publish the app to the stores?", "Yes. We prepare store listings, handle review requirements and manage releases on the App Store and Google Play."],
  ["Do you support the app after launch?", "Yes. We offer maintenance, monitoring, OS updates and new features as your users grow."],
] as const;

const ld = serviceGraph({
  path: PATH,
  name: "Mobile App Development",
  serviceType: "Mobile app development",
  description:
    "Design and development of iOS, Android and cross-platform mobile apps, including backend APIs, admin dashboards and app store launch.",
  offerings: [
    "iOS App Development (Swift)",
    "Android App Development (Kotlin)",
    "Cross-Platform Apps (Flutter & React Native)",
    "Backend APIs & Admin Dashboards",
    "App Store & Google Play Submission",
  ],
  faqs,
});

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdScript(ld) }} />
      <MobileAppDevelopmentClient />
    </>
  );
}