export const SITE = "https://www.devntomsolutions.com";
export const BRAND = "Devntom Solutions";

export type FaqItem = readonly [string, string] | { q: string; a: string };

export const SPEAKABLE_SPEC = {
  "@type": "SpeakableSpecification",
  cssSelector: ["main h1", "[data-aeo-summary]"],
} as const;

export function toJsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function breadcrumbList(
  items: readonly [string, string][],
  id?: string
) {
  return {
    "@type": "BreadcrumbList",
    ...(id ? { "@id": id } : {}),
    itemListElement: items.map(([name, item], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: item.startsWith("http") ? item : `${SITE}${item}`,
    })),
  };
}

export function faqPageNode(faqs: readonly FaqItem[], id?: string) {
  return {
    "@type": "FAQPage",
    ...(id ? { "@id": id } : {}),
    mainEntity: faqs.map((entry) => {
      const [q, a] = "q" in entry ? [entry.q, entry.a] : entry;
      return {
        "@type": "Question",
        name: q,
        acceptedAnswer: {
          "@type": "Answer",
          text: a,
        },
      };
    }),
  };
}

export function serviceGraph(opts: {
  path: string;
  name: string;
  serviceType: string;
  description: string;
  offerings?: readonly string[];
  faqs?: readonly FaqItem[];
  areaServed?: readonly string[];
}) {
  const url = `${SITE}${opts.path}`;
  const areas = opts.areaServed ?? ["Pakistan", "Saudi Arabia", "United Kingdom"];

  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: `${opts.name} | ${BRAND}`,
      description: opts.description,
      isPartOf: { "@id": `${SITE}/#website` },
      about: { "@id": `${url}#service` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      speakable: SPEAKABLE_SPEC,
      inLanguage: "en",
    },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: opts.name,
      serviceType: opts.serviceType,
      url,
      description: opts.description,
      provider: { "@id": `${SITE}/#organization` },
      areaServed: [
        ...areas.map((name) => ({ "@type": "Country", name })),
        { "@type": "Place", name: "Worldwide" },
      ],
      audience: {
        "@type": "Audience",
        audienceType: "Businesses, startups, and enterprises",
      },
      ...(opts.offerings?.length
        ? {
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: `${opts.name} capabilities`,
              itemListElement: opts.offerings.map((item) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: item },
              })),
            },
          }
        : {}),
    },
    breadcrumbList(
      [
        ["Home", SITE],
        ["Services", `${SITE}/services`],
        [opts.name, url],
      ],
      `${url}#breadcrumb`
    ),
  ];

  if (opts.faqs?.length) {
    graph.push(faqPageNode(opts.faqs, `${url}#faq`));
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function locationGraph(opts: {
  path: string;
  city: string;
  countryName: string;
  countryCode: string;
  region?: string;
  telephone?: string;
  languages: readonly string[];
  title: string;
  description: string;
  faqs: readonly FaqItem[];
}) {
  const url = `${SITE}${opts.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${opts.title} | ${BRAND}`,
        description: opts.description,
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": `${url}#office` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        speakable: SPEAKABLE_SPEC,
        inLanguage: "en",
      },
      {
        "@type": "ProfessionalService",
        "@id": `${url}#office`,
        name: `${BRAND} — ${opts.city}`,
        url,
        image: `${SITE}/logo.png`,
        email: "info@devntomsolutions.com",
        ...(opts.telephone ? { telephone: opts.telephone } : {}),
        parentOrganization: { "@id": `${SITE}/#organization` },
        address: {
          "@type": "PostalAddress",
          addressLocality: opts.city,
          ...(opts.region ? { addressRegion: opts.region } : {}),
          addressCountry: opts.countryCode,
        },
        areaServed: [
          { "@type": "City", name: opts.city },
          { "@type": "Country", name: opts.countryName },
        ],
        availableLanguage: opts.languages,
        knowsAbout: [
          "Website Development",
          "Custom Software Development",
          "Mobile App Development",
          "AI Automation",
          "Digital Marketing",
          "UI/UX Design",
          "SEO Optimization",
        ],
      },
      breadcrumbList(
        [
          ["Home", SITE],
          ["Contact & Offices", `${SITE}/contact`],
          [`${opts.city}, ${opts.countryName}`, url],
        ],
        `${url}#breadcrumb`
      ),
      faqPageNode(opts.faqs, `${url}#faq`),
    ],
  };
}
