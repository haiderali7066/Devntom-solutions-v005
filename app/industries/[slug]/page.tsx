import type { Metadata } from "next";
import { notFound } from "next/navigation";
import IndustryDetailClient from "./IndustryDetailClient";
import { INDUSTRIES_DATA, getAllIndustrySlugs, getIndustryBySlug } from "../industries-data";
import { projects } from "../../projects/projects";
import {
  BRAND,
  SITE,
  SPEAKABLE_SPEC,
  breadcrumbList,
  faqPageNode,
  toJsonLdScript,
} from "@/lib/seo-schema";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllIndustrySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) {
    return { title: "Industry Not Found", robots: { index: false } };
  }
  const url = `${SITE}/industries/${industry.slug}`;
  return {
    title: industry.metaTitle,
    description: industry.metaDescription,
    keywords: [...industry.keywords],
    alternates: { canonical: `/industries/${industry.slug}` },
    openGraph: {
      title: `${industry.metaTitle} | ${BRAND}`,
      description: industry.metaDescription,
      url,
      type: "website",
      images: [
        {
          url: industry.heroImage,
          width: 1200,
          height: 800,
          alt: `${industry.name} solutions by ${BRAND}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${industry.metaTitle} | ${BRAND}`,
      description: industry.metaDescription,
      images: [industry.heroImage],
    },
  };
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const url = `${SITE}/industries/${industry.slug}`;
  const relatedProjects = industry.portfolioSlugs
    .map((s) => projects.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const otherIndustries = INDUSTRIES_DATA.filter((item) => item.slug !== industry.slug)
    .slice(0, 3)
    .map((item) => ({
      slug: item.slug,
      name: item.name,
      heroImage: item.heroImage,
      tagline: item.tagline,
    }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${industry.metaTitle} | ${BRAND}`,
        description: industry.metaDescription,
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": `${url}#service` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        speakable: SPEAKABLE_SPEC,
        inLanguage: "en",
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `${industry.name} Software & Web Solutions`,
        serviceType: `${industry.name} Digital Engineering`,
        url,
        description: industry.metaDescription,
        provider: { "@id": `${SITE}/#organization` },
        areaServed: [
          { "@type": "Country", name: "Pakistan" },
          { "@type": "Country", name: "Saudi Arabia" },
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Place", name: "Worldwide" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${industry.shortName} deliverables`,
          itemListElement: industry.builds.map((item) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: item },
          })),
        },
      },
      breadcrumbList(
        [
          ["Home", SITE],
          ["Industries", `${SITE}/industries`],
          [industry.shortName, url],
        ],
        `${url}#breadcrumb`
      ),
      faqPageNode(industry.faqs, `${url}#faq`),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLdScript(jsonLd) }}
      />
      <IndustryDetailClient
        industry={industry}
        relatedProjects={relatedProjects}
        otherIndustries={otherIndustries}
      />
    </>
  );
}
