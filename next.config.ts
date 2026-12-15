import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...(process.env.NEXT_STANDALONE === "true" ? { output: "standalone" as const } : {}),
  allowedDevOrigins: ["**.run.app", "*.run.app", "**.vercel.app", "127.0.0.1", "localhost"],
  experimental: {
    agentFeedback: true,
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
  async redirects() {
    return [
      // Enforce single canonical www host
      {
        source: "/:path*",
        has: [{ type: "host", value: "devntomsolutions.com" }],
        destination: "https://www.devntomsolutions.com/:path*",
        permanent: true,
      },
      // Legacy & common alias service redirects
      {
        source: "/services/software-development",
        destination: "/services/custom-software-development",
        permanent: true,
      },
      {
        source: "/services/web-development",
        destination: "/services/website-development",
        permanent: true,
      },
      {
        source: "/services/website-design",
        destination: "/services/website-development",
        permanent: true,
      },
      {
        source: "/services/mobile-apps",
        destination: "/services/mobile-app-development",
        permanent: true,
      },
      {
        source: "/services/app-development",
        destination: "/services/mobile-app-development",
        permanent: true,
      },
      {
        source: "/services/seo",
        destination: "/services/seo-optimization",
        permanent: true,
      },
      {
        source: "/services/ai",
        destination: "/services/ai-automation",
        permanent: true,
      },
      {
        source: "/services/ui-ux",
        destination: "/services/ui-ux-design",
        permanent: true,
      },
      {
        source: "/services/marketing",
        destination: "/services/digital-marketing",
        permanent: true,
      },
      {
        source: "/locations",
        destination: "/contact",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
