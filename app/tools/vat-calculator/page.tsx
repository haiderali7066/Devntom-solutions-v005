import type { Metadata } from 'next';
import Link from 'next/link';
import { VAT_COUNTRIES } from './vat-countries';
import ConversionFunnel from '@/components/ConversionFunnel';
import RelatedToolsAndGuides from '../RelatedToolsAndGuides';
import { SITE, BRAND, SPEAKABLE_SPEC, breadcrumbList, faqPageNode, toJsonLdScript } from '@/lib/seo-schema';

const URL = `${SITE}/tools/vat-calculator`;

export const metadata: Metadata = {
  title: 'VAT & GST Calculator by Country',
  description:
    'Free VAT, GST, and sales tax calculators for Saudi Arabia (15%), UAE (5%), Pakistan (18%), Bahrain (10%), Oman (5%), and Australia (10%). Add or remove tax fast.',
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
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: URL,
    siteName: BRAND,
    title: `VAT, GST & Sales Tax Calculators | ${BRAND}`,
    description: 'Free VAT and sales tax calculators for six countries. Add or remove tax in seconds.',
    images: [{ url: '/og-tools.png', width: 1200, height: 630, alt: 'Tax calculators by Devntom Solutions' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@DevntomS18433',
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
      name: `VAT & GST Calculator by Country | ${BRAND}`,
      description:
        'Free VAT, GST and sales tax calculators for Saudi Arabia, UAE, Pakistan, Bahrain, Oman and Australia.',
      speakable: SPEAKABLE_SPEC,
      inLanguage: 'en',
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
      <div className="mx-auto max-w-5xl px-5 pb-20 pt-32">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-400">
          <Link href="/" className="hover:text-sky-400">Home</Link> /{' '}
          <Link href="/tools" className="hover:text-sky-400">Tools</Link> /{' '}
          <span className="text-slate-200">VAT Calculator</span>
        </nav>
        <h1 className="text-4xl font-black tracking-[-0.03em] sm:text-6xl">
          VAT, GST &amp; <span className="text-sky-400">Sales Tax Calculators</span>
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-300">
          Choose your country to add or remove tax at the correct standard rate, with local currency rounding.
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

      <section className="mx-auto max-w-5xl px-5 pb-8" aria-label="Quick VAT summary and rate table">
        <div data-aeo-summary="true" className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">Quick tax summary</p>
          <p className="mt-2 text-base leading-relaxed text-slate-200">
            Our country VAT and GST calculators compute net, tax, and gross invoice amounts locally in your browser across Saudi Arabia (15% SAR), UAE (5% AED), Bahrain (10% BHD, 3 decimals), Oman (5% OMR, 3 decimals), Pakistan (18% PKR), and Australia (10% AUD).
          </p>
        </div>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-5 py-3.5">Country</th>
                <th className="px-5 py-3.5">Tax</th>
                <th className="px-5 py-3.5">Standard Rate</th>
                <th className="px-5 py-3.5">Currency</th>
                <th className="px-5 py-3.5">Authority</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-slate-300">
              {VAT_COUNTRIES.map((c) => (
                <tr key={c.slug}>
                  <td className="px-5 py-3.5 font-semibold text-white">
                    <Link href={`/tools/vat-calculator/${c.slug}`} className="hover:text-sky-400 hover:underline">
                      {c.name}
                    </Link>
                  </td>
                  <td className="px-5 py-3.5">{c.taxName}</td>
                  <td className="px-5 py-3.5 font-mono text-sky-400">{c.rate}%</td>
                  <td className="px-5 py-3.5 font-mono">{c.currency}</td>
                  <td className="px-5 py-3.5 text-slate-400">{c.authority}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16" aria-label="VAT calculator FAQs">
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

      <RelatedToolsAndGuides
        dark
        tools={[
          { href: '/tools/zatca-qr-code-generator', title: 'ZATCA QR Code Generator', description: 'Encode Saudi e-invoice totals and 15% VAT amounts into compliant TLV Base64 QR codes.' },
          { href: '/tools/invoice-margin-calculator', title: 'Margin & Invoice Calculator', description: 'Work backward from target gross profit margin and apply VAT or GST cleanly.' },
        ]}
        guides={[
          { href: '/blog/multi-currency-and-vat-checkout-engineering', title: 'Multi-currency & VAT checkouts for KSA, UAE, PK & UK', description: 'Handling 3-decimal currencies, ZATCA QR receipts, and tax rounding accurately.' },
          { href: '/blog/zatca-e-invoicing-qr-codes-explained', title: 'ZATCA e-invoicing QR codes explained', description: 'How Tag-Length-Value and Base64 encoding work on Saudi simplified tax invoices.' },
        ]}
      />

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
