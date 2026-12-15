import type { MetadataRoute } from "next";
import { getAllPosts } from "./blog/posts";
import { INDUSTRIES_DATA } from "./industries/industries-data";
import { VAT_COUNTRIES } from "./tools/vat-calculator/vat-countries";

const SITE = "https://www.devntomsolutions.com";
const UPDATED = "2026-12-15";

type Entry = {
  path: string;
  live: boolean;
  priority: number;
  freq: "daily" | "weekly" | "monthly" | "yearly";
};

const pages: Entry[] = [
  // Core
  { path: "/", live: true, priority: 1.0, freq: "weekly" },
  { path: "/services", live: true, priority: 0.9, freq: "monthly" },
  { path: "/about", live: true, priority: 0.7, freq: "monthly" },
  { path: "/projects", live: true, priority: 0.8, freq: "weekly" },
  { path: "/industries", live: true, priority: 0.8, freq: "monthly" },
  { path: "/blog", live: true, priority: 0.8, freq: "weekly" },
  { path: "/contact", live: true, priority: 0.8, freq: "monthly" },
  { path: "/tools", live: true, priority: 0.85, freq: "monthly" },

  // Services
  { path: "/services/website-development", live: true, priority: 0.9, freq: "monthly" },
  { path: "/services/custom-software-development", live: true, priority: 0.9, freq: "monthly" },
  { path: "/services/mobile-app-development", live: true, priority: 0.9, freq: "monthly" },
  { path: "/services/ai-automation", live: true, priority: 0.9, freq: "monthly" },
  { path: "/services/digital-marketing", live: true, priority: 0.9, freq: "monthly" },
  { path: "/services/ui-ux-design", live: true, priority: 0.9, freq: "monthly" },
  { path: "/services/seo-optimization", live: true, priority: 0.9, freq: "monthly" },

  // Regional hubs
  { path: "/locations/lahore", live: true, priority: 0.85, freq: "monthly" },
  { path: "/locations/riyadh", live: true, priority: 0.85, freq: "monthly" },
  { path: "/locations/london", live: true, priority: 0.85, freq: "monthly" },

  // Tools
  { path: "/tools/redirect-map-generator", live: true, priority: 0.75, freq: "monthly" },
  { path: "/tools/seo-meta-serp-preview", live: true, priority: 0.75, freq: "monthly" },
  { path: "/tools/schema-markup-generator", live: true, priority: 0.75, freq: "monthly" },
  { path: "/tools/website-cost-calculator", live: true, priority: 0.75, freq: "monthly" },
  { path: "/tools/roi-break-even-calculator", live: true, priority: 0.75, freq: "monthly" },
  { path: "/tools/whatsapp-link-qr-generator", live: true, priority: 0.75, freq: "monthly" },
  { path: "/tools/html-to-video-converter", live: true, priority: 0.8, freq: "monthly" },
  { path: "/tools/meta-ads-image-cropper", live: true, priority: 0.8, freq: "monthly" },
  { path: "/tools/vat-calculator", live: true, priority: 0.75, freq: "monthly" },
  { path: "/tools/zatca-qr-code-generator", live: true, priority: 0.75, freq: "monthly" },
  { path: "/tools/invoice-margin-calculator", live: true, priority: 0.75, freq: "monthly" },

  // Legal
  { path: "/privacy-policy", live: true, priority: 0.3, freq: "yearly" },
  { path: "/terms-and-conditions", live: true, priority: 0.3, freq: "yearly" },
  { path: "/cookie-policy", live: true, priority: 0.3, freq: "yearly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();

  const staticPages = pages
    .filter((p) => p.live)
    .map((p) => ({
      url: p.path === "/" ? SITE : `${SITE}${p.path}`,
      lastModified: UPDATED,
      changeFrequency: p.freq,
      priority: p.priority,
    }));

  const industryPages: MetadataRoute.Sitemap = INDUSTRIES_DATA.map((ind) => ({
    url: `${SITE}/industries/${ind.slug}`,
    lastModified: UPDATED,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogPosts: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE}/blog/${post.slug}`,
    lastModified: post.updated ?? post.date,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  const vatCountryPages: MetadataRoute.Sitemap = VAT_COUNTRIES.map((country) => ({
    url: `${SITE}/tools/vat-calculator/${country.slug}`,
    lastModified: UPDATED,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  return [...staticPages, ...industryPages, ...blogPosts, ...vatCountryPages];
}
