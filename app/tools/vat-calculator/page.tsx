import type { Metadata } from 'next';
import Link from 'next/link';
import { VAT_COUNTRIES } from './vat-countries';
import ConversionFunnel from '@/components/ConversionFunnel';
import { SITE, BRAND, SPEAKABLE_SPEC, breadcrumbList, faqPageNode, toJsonLdScript } from '@/lib/seo-schema';

const URL = `${SITE}/tools/vat-calculator`;

export const metadata: Metadata = {
  title: 'VAT Calculator – Saudi Arabia, UAE, Pakistan, Bahrain, Oman & Australia',
  description:
    'Free VAT, GST and sales tax calculators for Saudi Arabia (15%), UAE (5%), Pakistan (18%), Bahrain (10%), Oman (5%) and Australia (10%). Add or remove tax in seconds.',
  keywords: [
    'VAT calculator',
    'GST calculator',
    'sales tax calculator',
    'add or remove VAT',
    'Saudi Arabia 15% VAT calculator',
    'UAE 5% VAT calculator',
    'Pakistan 18% GST calculator',
  ],
  alternates: { canonical: '/tools/vat-calculator' },
  openGraph: {
    type: 'website',
    url: URL,
    siteName: BRAND,
    title: `VAT, GST & Sales Tax Calculators | ${BRAND}`,
    description: 'Free VAT and sales tax calculators for six countries. Add or remove tax in seconds.',
    images: [{ url: '/og-tools.png', width: 1200, height: 630, alt: 'Tax calculators by Devntom Solutions' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `VAT, GST & Sales Tax Calculators | ${BRAND}`,
    description: 'Free VAT and sales tax calculators for six countries. Add or remove tax in seconds.',
    images: ['/og-tools.png'],
  },
};

const vatHubFaqs = [
  [
    'How do I add VAT or GST to a net price?',
    'Multiply the net price by (1 + tax rate / 100). For example, at 15% Saudi VAT, multiply the net amount by 1.15; at 18% Pakistan sales tax, multiply by 1.18.',
  ],
  [
    'How do I remove VAT or GST from an inclusive price?',
    'Divide the gross price by (1 + tax rate / 100) rather than subtracting the percentage directly. For instance, divide a 15% VAT-inclusive Saudi total by 1.15 to get the net amount.',
  ],
  [
    'Which countries are supported in this VAT calculator hub?',
    'We provide dedicated calculators with local currency formatting and tax authority guidance for Saudi Arabia (15%), United Arab Emirates (5%), Pakistan (18%), Bahrain (10%), Oman (5%) and Australia (10%).',
  ],
] as const;

const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${URL}#webpage`,
      url: URL,
      name: `VAT, GST & Sales Tax Calculators | ${BRAND}`,
      description:
        'Free VAT, GST and sales tax calculators for Saudi Arabia, UAE, Pakistan, Bahrain, Oman and Australia.',
      speakable: SPEAKABLE_SPEC,
      isPartOf: { '@id': `${SITE}/#website` },
      publisher: { '@id': `${SITE}/#organization` },
      breadcrumb: { '@id': `${URL}#breadcrumb` },
    },
    {
      '@type': 'ItemList',
      name: 'Country VAT & GST Calculators',
      itemListElement: VAT_COUNTRIES.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: `${c.name} ${c.taxName} Calculator (${c.rate}%)`,
        url: `${URL}/${c.slug}`,
      })),
    },
    breadcrumbList([
      ['Home', SITE],
      ['Tools', `${SITE}/tools`],
      ['VAT Calculator', URL],
    ], `${URL}#breadcrumb`),
    faqPageNode(vatHubFaqs, `${URL}#faq`),
  ],
};

export default function Page() {
  return (
    <main id="main" className="overflow-x-clip bg-[#05070F] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLdScript(ld) }}
      />
      <div className="mx-auto max-w-5xl px-5 pb-24 pt-32">
        <h1 className="text-4xl font-black tracking-[-0.03em] sm:text-6xl">
          VAT, GST &amp; <span className="text-sky-400">Sales Tax Calculators</span>
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-300">
          Choose your country to add or remove tax at the correct standard rate.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VAT_COUNTRIES.map((c) => (
            <Link
              key={c.slug}
              href={`/tools/vat-calculator/${c.slug}`}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-sky-400"
            >
              <p className="text-3xl font-black text-sky-400">{c.rate}%</p>
              <h2 className="mt-2 text-xl font-bold">{c.name} {c.taxName} Calculator</h2>
              <p className="mt-1 text-sm text-slate-400">{c.currency} · {c.authority}</p>
              <p className="mt-4 text-sm font-semibold text-blue-400 group-hover:underline">Open calculator →</p>
            </Link>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-5xl px-5 py-20" aria-label="VAT calculator FAQs">
        <h2 className="text-3xl font-black tracking-tight text-white">VAT &amp; GST calculator FAQs</h2>
        <div className="mt-8 space-y-3">
          {vatHubFaqs.map(([q, a]) => (
            <details key={q} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <summary className="cursor-pointer list-none font-bold text-white">{q}</summary>
              <p className="mt-3 leading-relaxed text-slate-300">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <ConversionFunnel
        eyebrow="Custom billing & tax"
        headingPrefix="Need VAT or invoicing"
        headingAccent="built into your"
        headingBold="software?"
        description="Devntom Solutions builds custom billing, ERP and e-commerce platforms for businesses across Pakistan, Saudi Arabia, UAE and the UK."
        secondaryHref="/services/custom-software-development"
        secondaryLabel="Custom software"
      />
    </main>
  );
}
