import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LenisProvider from "@/components/LenisProvider";
import CookieConsent from "@/components/CookieConsent";
import Cursor from "@/components/Cursor";

const SITE = "https://www.devntomsolutions.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),

  title: {
    default:
      "Devntom Solutions | Website, Software, Mobile App and AI Automation Company",
    template: "%s | Devntom Solutions",
  },

  description:
    "Devntom Solutions engineers websites, custom software, mobile apps, AI automation, UI/UX design, digital marketing and SEO for businesses in Pakistan, Saudi Arabia, the UK and worldwide.",

  applicationName: "Devntom Solutions",

  keywords: [
    "website development company",
    "custom software development",
    "mobile app development",
    "AI automation",
    "UI/UX design",
    "digital marketing",
    "SEO services",
    "software company Lahore",
    "software company Riyadh",
    "software company London",
  ],

  authors: [
    {
      name: "Devntom Solutions",
      url: SITE,
    },
  ],

  creator: "Devntom Solutions",
  publisher: "Devntom Solutions",

  alternates: {
    canonical: "/",
  },

  // Favicon, Apple Touch Icon, and web app manifest
  icons: {
    icon: [
      {
        url: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/favicon.ico",
        sizes: "48x48",
      },
    ],
    apple: [
      {
        url: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },

  manifest: "/manifest.webmanifest",

  openGraph: {
    type: "website",
    siteName: "Devntom Solutions",
    locale: "en_US",
    url: SITE,

    title: "Devntom Solutions | Where Systems Become Strategy",

    description:
      "Websites, custom software, mobile apps and AI automation, engineered as one connected system.",

    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Devntom Solutions | Where Systems Become Strategy",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Devntom Solutions | Where Systems Become Strategy",

    description:
      "Websites, custom software, mobile apps and AI automation, engineered as one connected system.",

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

  formatDetection: {
    telephone: false,
  },

  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } }
    : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050E1F",
  colorScheme: "light",
};

const orgLd = {
  "@context": "https://schema.org",

  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,

      name: "Devntom Solutions",
      alternateName: "DEVNTOM Solutions",

      url: SITE,
      logo: {
        "@type": "ImageObject",
        url: `${SITE}/logo.png`,
      },

      slogan: "Where Systems Become Strategy",

      description:
        "Devntom Solutions engineers websites, custom software, mobile apps, AI automation, UI/UX design, digital marketing and SEO for businesses in Pakistan, Saudi Arabia, the United Kingdom and worldwide.",

      email: "info@devntomsolutions.com",

      knowsAbout: [
        "Website Development",
        "Next.js and React Web Applications",
        "Custom Software Development",
        "SaaS, CRM and ERP Systems",
        "Mobile App Development (iOS, Android, Flutter, React Native)",
        "AI Automation and AI Agents",
        "Technical, On-Page and Local SEO",
        "UI/UX Design and Design Systems",
        "Digital Marketing and Paid Search",
        "ZATCA E-Invoicing Integration",
      ],

      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+92-325-6036838",
          email: "info@devntomsolutions.com",
          contactType: "sales",
          areaServed: "PK",
          availableLanguage: ["English", "Urdu"],
        },

        {
          "@type": "ContactPoint",
          telephone: "+966-583-408034",
          email: "info@devntomsolutions.com",
          contactType: "sales",
          areaServed: "SA",
          availableLanguage: ["English", "Arabic"],
        },

        {
          "@type": "ContactPoint",
          telephone: "+44-7475-352330",
          email: "info@devntomsolutions.com",
          contactType: "customer service",
          areaServed: "GB",
          availableLanguage: ["English"],
        },
      ],

      location: [
        {
          "@type": "Place",
          name: "Devntom Solutions — Lahore",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Lahore",
            addressRegion: "Punjab",
            addressCountry: "PK",
          },
        },

        {
          "@type": "Place",
          name: "Devntom Solutions — Riyadh",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Riyadh",
            addressCountry: "SA",
          },
        },

        {
          "@type": "Place",
          name: "Devntom Solutions — London",
          address: {
            "@type": "PostalAddress",
            addressLocality: "London",
            addressCountry: "GB",
          },
        },
      ],

      sameAs: [
        "https://www.instagram.com/devntom.solutions",
        "https://www.facebook.com/share/18ANCC7uwH/",
        "https://www.linkedin.com/in/devntom-solutions-6b15293b5",
        "https://www.pinterest.com/devntomsolutions",
        "https://x.com/DevntomS18433",
        "https://medium.com/@devntomsolutions",
        "https://stackoverflow.com/users/32455629/devntom-solutions",
        "https://www.reddit.com/user/Civil_Woodpecker7536/",
      ],
    },

    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Devntom Solutions",
      description: "Where Systems Become Strategy — Website, Custom Software, Mobile App and AI Automation Company.",

      publisher: {
        "@id": `${SITE}/#organization`,
      },

      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(orgLd),
          }}
        />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[4px] focus:bg-white focus:px-4 focus:py-2 focus:text-[#0B1F3B]"
        >
          Skip to content
        </a>

        <Navbar />
        <Cursor />

        <CookieConsent />
        {children}
        <LenisProvider />

        <Footer showCta={false} />
      </body>
    </html>
  );
}
