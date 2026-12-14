import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Acc, img, pop, ring, wrap } from "./shared";

const posts = [
  [
    "Pricing",
    "How much does a website really cost? What moves the price",
    "The factors that decide the cost, the questions that expose hidden fees, and how to get an accurate quote.",
    "/blog/how-much-does-a-website-cost",
    "photo-1460925895917-afdab827c52f",
  ],
  [
    "Comparison",
    "Next.js or WordPress: which is right for your business?",
    "Both can power an excellent website. The right choice depends on your team, goals and custom needs.",
    "/blog/nextjs-vs-wordpress",
    "photo-1531297484001-80022131f5a1",
  ],
  [
    "Guide",
    "How to brief a web design agency and get an accurate quote",
    "What to include in a clear brief, the questions to ask, and the warning signs to watch for.",
    "/blog/how-to-brief-a-web-agency",
    "photo-1519389950473-47ba0277781c",
  ],
] as const;

export default function BlogInsights() {
  return (
    <section className="bg-white py-24 md:py-36" aria-labelledby="blog-insights">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className={`${pop.className} max-w-3xl text-[clamp(2rem,4vw,3.6rem)] font-extralight leading-[1.05] tracking-[-0.03em] text-[#0B1F3B]`}>
            <span className="block">
              Ideas for <b className="font-bold">better</b>
            </span>
            <span className="block">
              websites and <Acc dark={false}>software</Acc>
            </span>
          </h2>
          <Link
            href="/blog"
            id="blog-insights"
            className={`inline-flex items-center gap-2 rounded-full border border-[#0B1F3B] px-6 py-3 font-medium text-[#0B1F3B] transition hover:bg-[#0B1F3B] hover:text-white ${ring}`}
          >
            Read the blog <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-14 grid border-t border-[#0B1F3B] md:grid-cols-3">
          {posts.map(([tag, title, excerpt, href, photoId], i) => (
            <Link
              key={title}
              href={href}
              className={`group flex flex-col justify-between gap-12 py-8 transition hover:bg-[#F5F9FF] md:px-8 ${i ? "md:border-l md:border-[#CFE2FF]" : "md:pl-0"} ${ring}`}
            >
              <div>
                <div className="mb-6 overflow-hidden rounded-[3px]">
                  <img
                    src={img(photoId, 800)}
                    alt={title}
                    loading="lazy"
                    className="h-48 w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <span className="rounded-full bg-[#E6F0FF] px-3 py-1 text-xs font-medium text-[#0052CC]">
                  {tag}
                </span>
                <h3 className={`${pop.className} mt-6 text-2xl font-semibold leading-snug tracking-[-0.02em] text-[#0B1F3B]`}>
                  {title}
                </h3>
                <p className="mt-3 font-light leading-relaxed text-[#475569]">
                  {excerpt}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 font-medium text-[#0052CC]">
                Read article{" "}
                <ArrowRight
                  size={16}
                  className="transition group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
