/* Blog data layer. Every reader goes through the async functions at the bottom, so when your admin
   panel starts saving posts to a database or CMS you only change those functions, not the pages.
   The articles below are written for the site: edit, replace or add more. */

export type Block =
  | { t: "p"; text: string }
  | { t: "h2"; text: string }
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "quote"; text: string; cite?: string }
  | { t: "callout"; title: string; text: string }
  | { t: "code"; lang: string; code: string };

export const CATEGORIES = ["Web Development", "AI Automation", "Digital Marketing", "Business Growth"] as const;
export type Category = (typeof CATEGORIES)[number];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  tags: string[];
  date: string;      // ISO, first published
  updated?: string;  // ISO, last edited
  author: { name: string; role: string };
  featured?: boolean;
  cover?: string;    // optional image path; without it a generated cover is drawn
  seoTitle?: string;
  seoDescription?: string;
  body: Block[];
};

export type PostMeta = Pick<Post, "slug" | "title" | "excerpt" | "category" | "tags" | "date" | "featured"> & { readMins: number };

const AUTHOR = { name: "DEVNTOM Team", role: "Engineering and strategy" };

const POSTS: Post[] = [
  /* ───────────────────────── 1 ───────────────────────── */
  {
    slug: "zatca-e-invoicing-qr-codes-explained",
    title: "ZATCA e-invoicing QR codes explained: fields, TLV and Base64",
    excerpt: "Selling in Saudi Arabia? Here is what the ZATCA invoice QR code contains, how the TLV and Base64 encoding works, and how to generate one correctly.",
    category: "Business Growth",
    tags: ["ZATCA", "Saudi Arabia", "E-invoicing", "QR code"],
    date: "2026-10-15",
    author: AUTHOR,
    seoTitle: "ZATCA QR Code Explained: Fields, TLV and Base64",
    body: [
      { t: "p", text: "If you issue invoices in Saudi Arabia, you will meet the ZATCA (Zakat, Tax and Customs Authority) e-invoicing rules. One visible part of them is the QR code printed on the invoice. It looks like a normal QR code, but what is inside it is very specific, and a small mistake in the encoding makes it fail validation." },
      { t: "callout", title: "Check the current rules", text: "E-invoicing requirements are introduced in phases and updated over time. Use this article to understand how the QR code works, and confirm the latest obligations for your business with ZATCA’s official documentation and your accountant." },
      { t: "h2", text: "What the QR code is for" },
      { t: "p", text: "The QR code lets a customer, an inspector or a scanning app read the key facts of an invoice instantly and check that they match the printed document. It was required on simplified tax invoices, the invoices a business issues to consumers, from the first phase of the e-invoicing rollout (the “generation” phase), and the later “integration” phase adds further requirements." },
      { t: "h2", text: "The five fields in the basic QR code" },
      { t: "ol", items: [
        "**Seller name**, exactly as registered.",
        "**VAT registration number** of the seller.",
        "**Invoice date and time**, in ISO 8601 format, for example `2026-10-15T09:30:00Z`.",
        "**Invoice total** including VAT.",
        "**VAT amount** on the invoice.",
      ] },
      { t: "p", text: "The later phase adds more data, such as a hash of the invoice and a cryptographic stamp, so check the current technical specification if your business has reached that phase." },
      { t: "h2", text: "What TLV means" },
      { t: "p", text: "TLV stands for **Tag, Length, Value**. Each field is stored as three parts, one after the other:" },
      { t: "ul", items: ["**Tag:** one byte that says which field this is (1 for seller name, 2 for VAT number, and so on up to 5).", "**Length:** one byte that says how many bytes the value takes.", "**Value:** the field itself, written as UTF-8 bytes."] },
      { t: "p", text: "You join the five TLV blocks into one sequence of bytes. Then you turn that whole sequence into **Base64** text. That Base64 string is what you put into the QR code." },
      { t: "h2", text: "A working example" },
      { t: "code", lang: "ts", code: "function tlv(tag: number, value: string) {\n  const bytes = new TextEncoder().encode(value); // UTF-8, so Arabic names work\n  return Uint8Array.from([tag, bytes.length, ...bytes]);\n}\n\nexport function zatcaBase64(f: { seller: string; vat: string; time: string; total: string; vatAmount: string }) {\n  const parts = [tlv(1, f.seller), tlv(2, f.vat), tlv(3, f.time), tlv(4, f.total), tlv(5, f.vatAmount)];\n  const all = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));\n  let offset = 0;\n  for (const p of parts) { all.set(p, offset); offset += p.length; }\n  return btoa(String.fromCharCode(...all)); // put this string in the QR code\n}" },
      { t: "p", text: "Notice that the length is measured in **bytes**, not characters. An Arabic seller name uses more bytes than letters, which is the most common cause of a wrong length byte." },
      { t: "h2", text: "Common mistakes" },
      { t: "ul", items: ["Counting characters instead of bytes for the length.", "Leaving the VAT amount out, or using the total before VAT.", "A timestamp in the wrong format.", "Putting the TLV text in the QR code instead of the Base64 version of it.", "A QR code printed too small to scan reliably."] },
      { t: "h2", text: "Skip the manual work" },
      { t: "p", text: "You can build this into your own invoicing system, or use our [ZATCA QR code generator](/tools/zatca-qr-code-generator) to create and download a correctly encoded code from your invoice details. If you need e-invoicing built into your software, [talk to our team](/contact)." },
    ],
  },

  /* ───────────────────────── 2 ───────────────────────── */
  {
    slug: "how-much-does-a-website-cost",
    title: "How much does a website really cost? What moves the price",
    excerpt: "A website can cost very little or a great deal. Here are the factors that decide where yours lands, the questions that expose hidden costs, and how to get an accurate quote.",
    category: "Web Development",
    tags: ["Website cost", "Planning", "Quotes"],
    date: "2026-10-08",
    author: AUTHOR,
    featured: true,
    seoTitle: "How Much Does a Website Cost? What Moves the Price",
    body: [
      { t: "p", text: "There is no single price for a website, because “a website” can mean a five-page brochure or a platform with customer accounts, payments and integrations. What you pay depends on what the site needs to do for your business, so the useful question is not “how much?” but “what drives the price?”" },
      { t: "h2", text: "Three kinds of website, three kinds of project" },
      { t: "ul", items: [
        "**A brochure site.** Five to ten pages, a contact form, edited rarely. The simplest and quickest to build.",
        "**A business website with a CMS.** Service pages, a blog, case studies, several page templates and an editor your team uses every week. Needs more design, structure and testing.",
        "**A custom platform.** Customer accounts, payments, dashboards or integrations with other systems. This is software engineering as much as web design.",
      ] },
      { t: "h2", text: "The five things that set the price" },
      { t: "ol", items: [
        "**Scope.** The number of pages and unique page layouts. Ten pages that share three layouts cost far less than ten that are each designed from scratch.",
        "**Design.** A template-based design is faster to produce than a custom, brand-led one with motion and illustration.",
        "**Functionality.** Contact forms are simple. Booking, online payments, user accounts, search and integrations with a CRM add real engineering work.",
        "**Content.** Who writes the copy, takes the photos and handles translations? Content is often the slowest part of a project.",
        "**Platform and performance.** A CMS your team can edit, strong SEO foundations, accessibility and speed targets all take planning and testing.",
      ] },
      { t: "h2", text: "Where money is usually wasted" },
      { t: "ul", items: [
        "Starting without a clear scope, then paying for changes midway.",
        "Skipping discovery and building the wrong thing very well.",
        "Cheap hosting and heavy images that make a good design feel slow.",
        "No plan for who will keep the content fresh after launch.",
      ] },
      { t: "callout", title: "Ask for a fixed quote", text: "A good agency gives you a fixed quote with the deliverables listed and a dated project plan. If a price arrives without either, ask what is and is not included." },
      { t: "h2", text: "Questions that reveal hidden costs" },
      { t: "ul", items: [
        "Who owns the design and code when the project is finished?",
        "How many rounds of revisions are included?",
        "What will hosting, licences and plugins cost each year?",
        "Who updates the site after launch, and how much does that cost?",
        "What happens to the price if the scope changes?",
      ] },
      { t: "h2", text: "How to get an accurate quote" },
      { t: "p", text: "The more clearly you describe the project, the closer the first quote will be to the final one. Share your goals and how you will measure success, who your customers are, the features you must have, two or three websites you like and why, your timeline, and a budget range. A budget range is not a trap. It helps the agency recommend the right approach instead of guessing." },
      { t: "h2", text: "Costs after launch" },
      { t: "p", text: "Plan for domain and hosting renewals, security and software updates, and ongoing improvements such as new pages, SEO and performance tuning. Many agencies offer a care plan so these are handled for a predictable monthly fee." },
      { t: "p", text: "For a first estimate, try our [website cost calculator](/tools/website-cost-calculator). When you are ready for a real quote, [tell us what you need](/contact) and we will reply with a plan, a timeline and a price." },
    ],
  },

  /* ───────────────────────── 3 ───────────────────────── */
  {
    slug: "website-redesign-without-losing-seo",
    title: "How to redesign your website without losing your Google rankings",
    excerpt: "A redesign can wipe out years of search traffic in a day. Follow this plan to keep what works, redirect what moves and launch safely.",
    category: "Web Development",
    tags: ["Redesign", "SEO", "Migration", "Redirects"],
    date: "2026-09-30",
    author: AUTHOR,
    body: [
      { t: "p", text: "A new design is exciting, but search engines do not care how the site looks. They care whether the pages that earned rankings are still there, still say the same useful things, and still load fast. Most traffic drops after a redesign come from a handful of avoidable mistakes." },
      { t: "h2", text: "Before you change anything" },
      { t: "ol", items: [
        "**Crawl the current site** and export every URL, title, heading and status code.",
        "**Find the pages that matter.** In Google Search Console and your analytics, list the pages that bring traffic, leads and backlinks.",
        "**Decide what stays, merges or goes.** Not every old page deserves a place on the new site, but every removal needs a plan.",
        "**Save a backup** of the old site and its content.",
      ] },
      { t: "h2", text: "Keep what already works" },
      { t: "p", text: "If a page ranks well, think twice before changing its URL, title, main heading or core content. A better design can sit around the same words and the same address. Improve the page, do not reinvent it." },
      { t: "h2", text: "Plan your redirects" },
      { t: "p", text: "Whenever an address changes, the old one must send visitors and search engines to the new one with a permanent (301) redirect." },
      { t: "ul", items: [
        "Redirect each old URL to the most relevant new page, one to one.",
        "Avoid chains (A to B to C), and avoid sending everything to the home page.",
        "Update internal links so they point to the final URLs.",
        "Keep the redirects in place for at least a year.",
      ] },
      { t: "code", lang: "js", code: "// next.config.js\nmodule.exports = {\n  async redirects() {\n    return [\n      { source: \"/old-services\", destination: \"/services\", permanent: true },\n      { source: \"/blog/2019/:slug\", destination: \"/blog/:slug\", permanent: true },\n    ];\n  },\n};" },
      { t: "p", text: "With hundreds of URLs, build the list in a spreadsheet and generate the rules automatically with our [redirect map generator](/tools/redirect-map-generator)." },
      { t: "callout", title: "The most common launch mistake", text: "Staging sites are usually set to “noindex” or blocked in robots.txt so they stay out of Google. If those settings are copied to the live site, your pages will drop out of search. Check both on launch day." },
      { t: "h2", text: "Launch-day checks" },
      { t: "ul", items: [
        "Redirects work, and key old URLs return a 301 to the right page.",
        "The live site is indexable, with no accidental `noindex` and no blocking in `robots.txt`.",
        "Titles, descriptions, headings and structured data carried over.",
        "The sitemap is updated and submitted in Search Console.",
        "Analytics and conversion tracking are firing.",
        "The new pages pass a speed and mobile test.",
      ] },
      { t: "h2", text: "After launch" },
      { t: "p", text: "Watch Search Console for crawl errors and 404s every day for the first week, then weekly for a couple of months. Fix broken links quickly, compare traffic for your key pages with the period before launch, and expect some short-term movement while search engines re-crawl the site." },
      { t: "p", text: "Planning a redesign? [Talk to us](/contact) and we will include an SEO migration plan from day one." },
    ],
  },

  /* ───────────────────────── 4 ───────────────────────── */
  {
    slug: "core-web-vitals-explained",
    title: "Core Web Vitals in plain English: LCP, INP and CLS",
    excerpt: "Three numbers describe how fast and stable your pages feel to real visitors. Here is what they mean, the targets to aim for, and the fixes that work.",
    category: "Web Development",
    tags: ["Performance", "Core Web Vitals", "Next.js"],
    date: "2026-09-24",
    author: AUTHOR,
    body: [
      { t: "p", text: "Core Web Vitals are three measurements Google uses to describe how a page feels to real visitors: how fast the main content appears, how quickly the page reacts, and how stable the layout stays." },
      { t: "h2", text: "The three metrics" },
      { t: "h3", text: "LCP: Largest Contentful Paint" },
      { t: "p", text: "LCP measures how long it takes for the biggest visible element, usually a hero image or headline, to render. **Good: 2.5 seconds or less.**" },
      { t: "h3", text: "INP: Interaction to Next Paint" },
      { t: "p", text: "INP measures how quickly the page responds when someone taps, clicks or types, across the whole visit. **Good: 200 milliseconds or less.** It replaced First Input Delay as a Core Web Vital in March 2024." },
      { t: "h3", text: "CLS: Cumulative Layout Shift" },
      { t: "p", text: "CLS measures unexpected movement, such as a button jumping because an image loaded late. **Good: 0.1 or less.**" },
      { t: "p", text: "Google assesses these at the 75th percentile of real visits, so three out of four visits need to meet each threshold." },
      { t: "h2", text: "What usually makes pages slow" },
      { t: "ul", items: ["Oversized or unoptimised images.", "Too much JavaScript loading up front.", "Web fonts that block rendering.", "Third-party scripts such as chat widgets and trackers.", "No caching or content delivery network (CDN)."] },
      { t: "h2", text: "Fixes that work" },
      { t: "ul", items: ["Serve modern, correctly sized images and load the hero image with priority.", "Split code so each page loads only what it needs.", "Reserve space for images, ads and embeds so the layout never jumps.", "Delay non-essential third-party scripts until after the page is usable.", "Host on infrastructure with a CDN."] },
      { t: "code", lang: "tsx", code: "import Image from \"next/image\";\n\nexport function Hero() {\n  return (\n    <Image\n      src=\"/hero.jpg\"\n      alt=\"Team reviewing a new website design\"\n      width={1600}\n      height={900}\n      priority // the hero is usually the LCP element\n      sizes=\"(min-width: 1024px) 1200px, 100vw\"\n    />\n  );\n}" },
      { t: "p", text: "Setting `width` and `height` also reserves the space, which protects your CLS score." },
      { t: "h2", text: "A simple routine" },
      { t: "ol", items: ["Check real-visitor data in PageSpeed Insights or the Core Web Vitals report in Search Console.", "Find the element that is your LCP, usually the hero image or headline.", "Reduce the JavaScript that runs before the page is usable.", "Fix anything that shifts the layout.", "Re-test after every significant change, because new scripts and images bring problems back."] },
      { t: "callout", title: "Lab data and real data differ", text: "Lighthouse is a lab test. Core Web Vitals come from real visits. A perfect Lighthouse score is a great sign, but check both." },
    ],
  },

  /* ───────────────────────── 5 ───────────────────────── */
  {
    slug: "local-seo-for-service-businesses",
    title: "Local SEO for service businesses: how to show up “near me”",
    excerpt: "When customers search for a service nearby, a handful of businesses win the map and the first page. Here is what puts you among them.",
    category: "Digital Marketing",
    tags: ["Local SEO", "Google Business Profile", "Reviews"],
    date: "2026-09-18",
    author: AUTHOR,
    body: [
      { t: "p", text: "Local search is where intent is strongest. Someone searching for “web developer in Lahore” or “accountant near me” usually wants to hire this week. Google answers with a map and a short list of businesses, and getting onto that list is worth the effort." },
      { t: "h2", text: "What Google looks at" },
      { t: "p", text: "Google describes local ranking in three ideas: **relevance** (how well your profile matches the search), **distance** (how close you are to the searcher), and **prominence** (how well known and trusted you are). You cannot change distance, but you can improve the other two." },
      { t: "h2", text: "Step 1: Build a complete Google Business Profile" },
      { t: "ul", items: [
        "Claim and verify your profile.",
        "Choose the most accurate primary category, and add secondary ones that really apply.",
        "Add your services, opening hours, phone number, website and a clear description.",
        "Upload real photos of your team, work and premises.",
        "Keep everything up to date, including holiday hours.",
      ] },
      { t: "h2", text: "Step 2: Keep your name, address and phone consistent" },
      { t: "p", text: "Your business name, address and phone number should be written the same way on your website, your profile and every directory. Inconsistent details confuse both customers and search engines." },
      { t: "h2", text: "Step 3: Build pages for the places you serve" },
      { t: "p", text: "A page for each location or service area, with unique and useful content, helps you appear for searches in that place. Describe the real work you do there, add local details and avoid copying the same text with the city name swapped." },
      { t: "p", text: "If you operate in several countries or cities, give each office its own profile and its own page. Mark them up with structured data:" },
      { t: "code", lang: "json", code: "{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"LocalBusiness\",\n  \"name\": \"Your Business\",\n  \"telephone\": \"+00 000 0000000\",\n  \"url\": \"https://www.example.com\",\n  \"address\": {\n    \"@type\": \"PostalAddress\",\n    \"streetAddress\": \"Street and number\",\n    \"addressLocality\": \"Lahore\",\n    \"addressCountry\": \"PK\"\n  }\n}" },
      { t: "h2", text: "Step 4: Earn reviews the honest way" },
      { t: "ul", items: ["Ask every happy customer, ideally soon after the job is done, with a direct link to your review page.", "Reply to all reviews, good and bad, politely and specifically.", "Never buy, fake or trade reviews, because it breaks Google’s rules and customers can tell."] },
      { t: "h2", text: "Step 5: Be useful on your website" },
      { t: "p", text: "Show your address, hours and a map, make it easy to call or message you, and publish content that answers local questions. A fast, mobile-friendly site supports everything above." },
      { t: "callout", title: "Be patient", text: "Local rankings improve as your profile, reviews and website build trust together. Expect steady gains over months, not days." },
    ],
  },

  /* ───────────────────────── 6 ───────────────────────── */
  {
    slug: "nextjs-vs-wordpress",
    title: "Next.js or WordPress: which is right for your business?",
    excerpt: "Both can power an excellent website. The better choice depends on your team, your goals and how much custom behaviour you need.",
    category: "Web Development",
    tags: ["Next.js", "WordPress", "CMS"],
    date: "2026-09-10",
    author: AUTHOR,
    body: [
      { t: "p", text: "WordPress and Next.js are often compared as if one must win. In reality they solve different problems, and plenty of strong websites use either, or both together." },
      { t: "h2", text: "Where WordPress is strong" },
      { t: "ul", items: ["A huge ecosystem of themes and plugins for common needs.", "Editing that non-technical teams already know.", "Quick to launch a standard business site.", "A large pool of developers and agencies."] },
      { t: "h2", text: "Where Next.js is strong" },
      { t: "ul", items: ["Speed by default, through server rendering and static generation.", "Full control over design, behaviour and user experience.", "A natural fit for custom features, dashboards and app-like experiences.", "Less dependence on third-party plugins, so fewer update conflicts."] },
      { t: "h2", text: "Costs and trade-offs" },
      { t: "p", text: "WordPress is usually cheaper to start for a simple site. Over time, plugin conflicts, heavy themes and security updates can add maintenance work. Next.js takes more effort to build, and changes need a developer unless it is paired with a content management system your team can edit." },
      { t: "h2", text: "Questions to ask yourself" },
      { t: "ul", items: [
        "Who will edit the site every week, and how technical are they?",
        "Do we need features that do not exist as trusted plugins?",
        "How important is speed to our customers and to search?",
        "Do we have, or can we hire, ongoing technical support?",
        "Will the website grow into a product, with accounts, dashboards or integrations?",
      ] },
      { t: "h2", text: "How to choose" },
      { t: "ul", items: [
        "**Choose WordPress** if you need a standard site quickly, your team will edit it daily, and the features you need already exist as trusted plugins.",
        "**Choose Next.js** if speed, a distinctive design or custom functionality are central to the business.",
        "**Consider both.** Next.js with a headless CMS gives editors a familiar interface while visitors get a fast, flexible front end.",
      ] },
      { t: "callout", title: "Start from the goal", text: "Decide what the website must achieve and who will maintain it. The platform should follow from that, not the other way round." },
      { t: "p", text: "Not sure which fits? [Talk to us](/contact) and we will recommend an approach for your project, even if it is not the one we would build." },
    ],
  },

  /* ───────────────────────── 7 ───────────────────────── */
  {
    slug: "website-accessibility-basics",
    title: "Website accessibility basics: ten fixes that help everyone",
    excerpt: "Accessible websites reach more people, convert better and rank more easily. These ten fixes cover most of what matters, with a simple way to test them.",
    category: "Web Development",
    tags: ["Accessibility", "WCAG", "UX"],
    date: "2026-09-02",
    author: AUTHOR,
    body: [
      { t: "p", text: "Web accessibility means building sites that people can use whatever their abilities, device or situation. That includes people who use screen readers or keyboards, people with low vision or colour blindness, and anyone squinting at a phone in bright sunlight. Accessible design is good design, and most of it also helps search engines understand your pages." },
      { t: "h2", text: "The standard to aim for" },
      { t: "p", text: "The widely used reference is the Web Content Accessibility Guidelines (WCAG), and most organisations aim for **level AA**. Accessibility laws and expectations differ by country, so check what applies to your business, but the practical fixes below are a strong foundation anywhere." },
      { t: "h2", text: "Ten fixes with the biggest impact" },
      { t: "ol", items: [
        "**Enough colour contrast.** Normal text needs a contrast ratio of at least 4.5 to 1 against its background, and large text and interface parts at least 3 to 1.",
        "**Full keyboard access.** Everything you can click must work with Tab, Enter and Escape, and the focus indicator must always be visible.",
        "**Meaningful alt text.** Describe images that carry information, and leave the alt empty for purely decorative ones.",
        "**Labelled form fields.** Every input needs a visible label, and error messages should say what went wrong and how to fix it.",
        "**A logical heading order.** One `h1`, then `h2` and `h3` in a sensible hierarchy, so people can navigate by headings.",
        "**Descriptive link text.** “Read our pricing guide” works for everyone. “Click here” does not.",
        "**Never rely on colour alone.** Add an icon or text so that errors and states are clear to colour-blind users.",
        "**Captions and transcripts** for video and audio.",
        "**Respect reduced motion.** Offer a calmer experience to people who turn animation off in their system settings.",
        "**Comfortable touch targets.** Make buttons and links large enough to tap, at least 24 by 24 pixels under WCAG 2.2, and larger is better.",
      ] },
      { t: "code", lang: "css", code: ":focus-visible {\n  outline: 2px solid #0A5CFF;\n  outline-offset: 3px;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  * {\n    animation: none !important;\n    transition: none !important;\n  }\n}" },
      { t: "h2", text: "How to test" },
      { t: "ul", items: [
        "Put your mouse aside and use the whole site with only the keyboard.",
        "Zoom the page to 200 percent and check that nothing breaks.",
        "Try a screen reader on your key pages, such as VoiceOver on Apple devices or NVDA on Windows.",
        "Run automated tools like Lighthouse or axe, which catch many issues but not all of them.",
      ] },
      { t: "callout", title: "Build it in, do not bolt it on", text: "Fixing accessibility after launch costs more than designing for it. Agree on accessibility goals in the brief, and test as you build." },
    ],
  },

  /* ───────────────────────── 8 ───────────────────────── */
  {
    slug: "ai-automation-business-processes",
    title: "Five business processes you can automate with AI this quarter",
    excerpt: "Start with work that is frequent, repetitive and low risk. These five processes are where most teams see time come back first.",
    category: "AI Automation",
    tags: ["AI automation", "Workflows", "Productivity"],
    date: "2026-08-27",
    author: AUTHOR,
    body: [
      { t: "p", text: "AI automation means connecting software workflows with AI models so repetitive work happens without someone doing it by hand. The best first projects are frequent, rule-based and easy to check." },
      { t: "h2", text: "Five places to start" },
      { t: "h3", text: "1. Lead qualification and routing" },
      { t: "p", text: "Incoming forms and emails are classified, enriched with company details and sent to the right person with a suggested reply, so no enquiry waits in a shared inbox." },
      { t: "h3", text: "2. Customer support triage" },
      { t: "p", text: "Tickets are categorised by topic and urgency, and answers are drafted from your help documents for an agent to review and send." },
      { t: "h3", text: "3. Document and invoice processing" },
      { t: "p", text: "Key fields are extracted from PDFs and emails, then checked and sent into your accounting or CRM system." },
      { t: "h3", text: "4. Reporting and summaries" },
      { t: "p", text: "Data is pulled from your tools every week and turned into a short summary of what changed and what needs attention." },
      { t: "h3", text: "5. Internal knowledge search" },
      { t: "p", text: "Staff ask questions in plain language and get answers from policies, proposals and past projects, with links to the source." },
      { t: "h2", text: "Keep a human in the loop" },
      { t: "p", text: "AI can be wrong, so design for that from the start:" },
      { t: "ul", items: ["Have a person review anything that reaches a customer until you trust the results.", "Log what the automation did so you can audit it.", "Provide a clear fallback when the system is not confident.", "Keep sensitive data out of tools you have not checked for privacy and security."] },
      { t: "h2", text: "How to start well" },
      { t: "ol", items: ["Pick one process that costs real time every week.", "Measure the baseline: hours spent and errors made today.", "Build the smallest workflow that does the job.", "Run it alongside the manual process and compare.", "Expand only when the numbers justify it."] },
      { t: "callout", title: "Measure the saving", text: "Automation is only worth it if the time saved is measurable. Agree how you will measure it before you build." },
      { t: "p", text: "Want help finding the first process worth automating? [Book a conversation](/contact) and we will map it with you." },
    ],
  },

  /* ───────────────────────── 9 ───────────────────────── */
  {
    slug: "chatbot-ai-agent-or-workflow",
    title: "Chatbot, AI agent or workflow: which one does your business need?",
    excerpt: "The words get mixed up, but the three are different tools with different risks and costs. Here is how to choose the simplest one that does the job.",
    category: "AI Automation",
    tags: ["AI agents", "Chatbots", "Automation"],
    date: "2026-08-20",
    author: AUTHOR,
    body: [
      { t: "p", text: "“We want an AI agent” is a common request, and often the real need is simpler. Chatbots, workflows and agents solve different problems, and picking the wrong one is how projects become expensive, slow or unreliable." },
      { t: "h2", text: "The three in plain terms" },
      { t: "h3", text: "Workflow: a fixed path" },
      { t: "p", text: "A workflow follows steps you define: when a form arrives, classify it, look up the customer, create a task, send a reply. AI may power one or two of the steps, but the route is fixed. This is the most predictable and the easiest to test." },
      { t: "h3", text: "Chatbot: a conversation" },
      { t: "p", text: "A chatbot is an interface where people ask questions and get answers, usually from your own documents. It is ideal for support questions, product guidance and internal help desks." },
      { t: "h3", text: "Agent: a goal and some tools" },
      { t: "p", text: "An agent is given a goal and a set of tools, and decides for itself which steps to take, for example researching a topic, drafting a report and updating a record. It is flexible, and also the hardest to keep reliable." },
      { t: "h2", text: "How to choose" },
      { t: "ul", items: [
        "**Do you know the steps in advance?** Use a workflow.",
        "**Do people mainly need answers from your content?** Use a chatbot grounded in your documents.",
        "**Is the task open-ended and different every time?** Consider an agent, with strict limits.",
      ] },
      { t: "p", text: "Many good solutions combine them: a chatbot answers questions, and when someone wants a quote it hands off to a workflow that creates the lead." },
      { t: "h2", text: "What to ask before you build" },
      { t: "ol", items: [
        "What decision or task are we improving, and how will we measure it?",
        "What is the cost of a wrong answer?",
        "Which of our data does it need, and who may see it?",
        "Where does a human check or take over?",
        "How will we test it with real examples before customers see it?",
      ] },
      { t: "callout", title: "Start with the simplest thing that works", text: "A well-built workflow often delivers most of the value of an agent, with far less risk. Add autonomy only where the task truly needs it." },
      { t: "p", text: "Not sure which you need? [Describe the problem](/contact) and we will recommend the simplest approach." },
    ],
  },

  /* ───────────────────────── 10 ───────────────────────── */
  {
    slug: "seo-launch-checklist",
    title: "A launch-day SEO checklist for new websites",
    excerpt: "Most launch-day SEO problems are avoidable. Work through this list before you go live and again the week after.",
    category: "Digital Marketing",
    tags: ["SEO", "Launch", "Checklist"],
    date: "2026-08-13",
    author: AUTHOR,
    body: [
      { t: "p", text: "A new website can look perfect and still be invisible to search engines because of one forgotten setting. This checklist covers the basics we verify on every launch." },
      { t: "h2", text: "Technical foundations" },
      { t: "ul", items: [
        "The site is served over HTTPS.",
        "Pages are indexable: no accidental `noindex` tags and nothing important blocked in `robots.txt`.",
        "An XML sitemap exists and is submitted to Search Console.",
        "Every page has a canonical URL.",
        "Old URLs redirect to their new equivalents with permanent (301) redirects.",
        "The site is fast and works well on mobile.",
        "A helpful custom 404 page guides visitors back.",
      ] },
      { t: "h2", text: "On-page basics" },
      { t: "ul", items: ["A unique title of about 60 characters and a description of about 150 to 160 characters on every page.", "One `h1` per page, followed by a logical order of `h2` and `h3` headings.", "Descriptive internal links with meaningful anchor text.", "Useful alt text on meaningful images.", "Short, readable URLs."] },
      { t: "h2", text: "Structured data and metadata" },
      { t: "p", text: "In Next.js, set metadata per page, and add JSON-LD for your organisation and for page types such as articles, services and FAQs." },
      { t: "code", lang: "tsx", code: "export const metadata = {\n  title: \"Website Development | DEVNTOM Solutions\",\n  description: \"Fast, search-ready websites built with Next.js.\",\n  alternates: { canonical: \"/services/website-development\" },\n};" },
      { t: "h2", text: "Content" },
      { t: "ul", items: ["Each page targets one clear topic and answers the question behind the search.", "Important pages are linked from the main navigation or from related pages.", "There is no leftover placeholder text or thin, duplicate content."] },
      { t: "h2", text: "Tracking and local search" },
      { t: "ul", items: ["Connect Google Search Console and your analytics before launch.", "Create or update your Google Business Profile, with the same name, address and phone number as your website."] },
      { t: "h2", text: "After launch" },
      { t: "p", text: "Check indexing and crawl errors in Search Console during the first weeks, fix anything flagged, and keep publishing helpful content around the questions your customers actually ask." },
      { t: "callout", title: "SEO is a habit", text: "A clean launch gives you a strong start. Rankings grow from consistent, useful content and a fast, well-structured site over time." },
    ],
  },

  /* ───────────────────────── 11 ───────────────────────── */
  {
    slug: "landing-page-conversion-checklist",
    title: "A landing page checklist: ten things that turn visitors into leads",
    excerpt: "You can pay for traffic, but you cannot pay for it to convert. Use this checklist to build a landing page that gives every visit a fair chance.",
    category: "Digital Marketing",
    tags: ["Landing pages", "Conversion", "Lead generation"],
    date: "2026-08-06",
    author: AUTHOR,
    body: [
      { t: "p", text: "A landing page has one job: to get a visitor to take one action. When campaigns underperform, the problem is often not the ad but the page it points to. This checklist covers what to get right before you spend on traffic." },
      { t: "h2", text: "The ten-point checklist" },
      { t: "ol", items: [
        "**One goal.** Pick a single action, such as booking a call or requesting a quote, and make everything support it.",
        "**Message match.** The headline should repeat the promise of the ad or link that brought people here.",
        "**A clear headline and sub-headline.** In a few seconds a visitor should know what you offer, who it is for and what happens next.",
        "**Benefits before features.** Say what changes for the customer, then explain how.",
        "**Real proof.** Genuine testimonials, client logos you have permission to show, results and case studies. Never invent them.",
        "**A visible call to action.** Use a specific label like “Get my quote”, repeat it down the page, and keep it above the fold on mobile.",
        "**A short form.** Ask only for what you need to follow up. Every extra field loses some people.",
        "**Answers to objections.** A short FAQ about price, timing and process removes doubts.",
        "**Speed and mobile polish.** Most visits come from phones, so test on a real device and keep the page fast.",
        "**Tracking.** Record form submissions, calls and clicks so you know which campaigns actually produce leads.",
      ] },
      { t: "h2", text: "Remove distractions" },
      { t: "p", text: "A landing page does not need the full site menu, social feeds or unrelated links. Each exit gives visitors a reason to leave. Keep a logo and the contact details, and keep the path to the goal clear." },
      { t: "h2", text: "Test one change at a time" },
      { t: "ul", items: ["Change a single element, such as the headline or button text, then compare results.", "Wait for enough visits before judging, because small numbers mislead.", "Keep a log of what you tested and what you learned."] },
      { t: "callout", title: "Send paid traffic to a page built for it", text: "Sending ad clicks to a generic home page splits attention across many goals. A focused page usually converts better and shows you what works." },
      { t: "p", text: "We design and build landing pages that load fast and convert. [Tell us about your campaign](/contact) and we will suggest a plan." },
    ],
  },

  /* ───────────────────────── 12 ───────────────────────── */
  {
    slug: "how-to-brief-a-web-agency",
    title: "How to brief a web design agency and get an accurate quote",
    excerpt: "A clear brief saves weeks. Here is what to include, the questions to ask an agency, and the warning signs to watch for.",
    category: "Business Growth",
    tags: ["Agency", "Briefing", "Planning"],
    date: "2026-07-30",
    author: AUTHOR,
    body: [
      { t: "p", text: "The quality of a website project is shaped long before design starts. A good brief helps an agency understand your business, price the work fairly and avoid surprises." },
      { t: "h2", text: "What a good brief includes" },
      { t: "ol", items: [
        "**About your business:** what you do and who you serve.",
        "**Goals:** what the website must achieve and how you will measure it.",
        "**Audience:** who visits and what they need to do.",
        "**Scope:** the pages and must-have features.",
        "**Content and assets:** what you have and what still needs creating.",
        "**References:** sites you like and dislike, with reasons.",
        "**Timeline:** key dates such as a launch or campaign.",
        "**Budget range:** even an approximate one.",
        "**Decision process:** who approves work and how quickly.",
      ] },
      { t: "h2", text: "Questions to ask the agency" },
      { t: "ul", items: ["How will you learn about our customers before designing?", "Is the quote fixed, and what exactly does it include?", "What happens after launch, and who supports us?", "Who will we talk to week to week?", "Can we see similar work?"] },
      { t: "h2", text: "Red flags" },
      { t: "ul", items: ["A price with no list of deliverables.", "No questions about your goals or customers.", "No plan for testing, speed or accessibility.", "Unclear ownership of the finished design and code.", "Pressure to sign quickly."] },
      { t: "h2", text: "Make decisions easier" },
      { t: "p", text: "Name one person who can say yes, collect feedback into a single list rather than many separate messages, and agree review dates at the start. Slow decisions are the most common reason projects overrun." },
      { t: "callout", title: "Ownership matters", text: "Confirm in writing that you own the finished design and code once the project is paid for." },
      { t: "p", text: "Ready to brief us? [Send your project details](/contact) and we will come back with a plan, a timeline and a quote." },
    ],
  },

  /* ───────────────────────── 13 ───────────────────────── */
  {
    slug: "custom-software-vs-off-the-shelf-crm-erp",
    title: "Custom software vs off-the-shelf CRM and ERP: how growing businesses decide",
    excerpt: "Outgrowing spreadsheets and per-seat SaaS subscriptions? Here is a practical framework for deciding when off-the-shelf tools make sense and when bespoke software pays off.",
    category: "Business Growth",
    tags: ["Custom software", "CRM", "ERP", "SaaS", "Operations"],
    date: "2026-11-18",
    author: AUTHOR,
    featured: true,
    seoTitle: "Custom Software vs Off-the-Shelf CRM & ERP: Decision Guide",
    seoDescription: "Compare custom software development against off-the-shelf CRM and ERP platforms across total cost, workflow fit, integrations and ownership.",
    body: [
      { t: "p", text: "Every growing company reaches a point where spreadsheets break and off-the-shelf SaaS subscriptions start creating as much manual work as they solve. Deciding between buying another ready-made platform and commissioning [custom software development](/services/custom-software-development) comes down to workflow fit, five-year cost and data ownership." },
      { t: "h2", text: "When off-the-shelf CRM or ERP makes sense" },
      { t: "p", text: "Ready-made tools win when your workflow matches standard industry templates and speed to launch matters more than tailoring. Accounting ledgers, basic email marketing and standard HR leave tracking rarely justify custom engineering from scratch." },
      { t: "ul", items: [
        "**Standard processes:** Your team can follow the software's built-in stages without awkward workarounds.",
        "**Small headcount:** Per-seat licensing stays predictable when fewer than 10 to 15 staff need daily access.",
        "**Quick validation:** You are testing a new business line and want software live within days.",
      ] },
      { t: "h2", text: "Signs you have outgrown off-the-shelf platforms" },
      { t: "ol", items: [
        "**Spreadsheet glue:** Staff export CSVs from your CRM, manipulate numbers in Excel and re-upload them into billing.",
        "**Rising seat and add-on costs:** Adding branches, dealers or external customers multiplies monthly SaaS fees.",
        "**Compliance and regional gaps:** Local tax invoicing—such as [Saudi ZATCA e-invoicing QR compliance](/tools/zatca-qr-code-generator) or multi-currency VAT rules—requires expensive third-party plugins.",
        "**Disconnected customer journeys:** Your website enquiry form, WhatsApp conversations and operations team live in separate silos.",
      ] },
      { t: "h2", text: "What bespoke business software actually delivers" },
      { t: "p", text: "Instead of paying forever for features nobody uses, custom web applications let you model exact approvals, inventory rules, customer portals and API integrations with zero per-user licensing fees. Teams in [Lahore](/locations/lahore), [Riyadh](/locations/riyadh) and [London](/locations/london) typically start with a focused Phase 1 release covering the highest-friction workflow first." },
      { t: "callout", title: "You do not have to replace everything on day one", text: "Keep reliable systems like accounting intact and connect them via clean REST APIs while replacing only the manual bottlenecks." },
      { t: "p", text: "Planning a portal, CRM or internal tool? Explore our [Website Cost Calculator](/tools/website-cost-calculator) to frame your budget drivers or [book a technical scoping call](/contact#contact-form)." },
    ],
  },

  /* ───────────────────────── 14 ───────────────────────── */
  {
    slug: "technical-seo-website-migration-guide",
    title: "How to migrate or redesign a website without losing SEO rankings",
    excerpt: "Redesigning a slow site or moving to Next.js? Follow this technical SEO migration workflow—redirects, canonicals, structured data and post-launch checks.",
    category: "Digital Marketing",
    tags: ["Technical SEO", "301 Redirects", "Next.js", "Migration"],
    date: "2026-11-26",
    author: AUTHOR,
    seoTitle: "Website Migration SEO Checklist: Zero-Drop Redesign Guide",
    seoDescription: "Step-by-step technical SEO checklist for website redesigns and Next.js migrations: 301 redirect mapping, canonicals, sitemaps and Core Web Vitals.",
    body: [
      { t: "p", text: "Website redesigns fail organically for one predictable reason: teams change URL structures, strip internal links or drop structured metadata during launch without mapping permanent redirects. Whether you are upgrading from WordPress to [Next.js website development](/services/website-development) or consolidating legacy service pages, clean migration engineering protects every ranking you earned." },
      { t: "h2", text: "1. Audit every indexed and linked URL before writing code" },
      { t: "p", text: "Export all active URLs from Google Search Console, server logs and your existing XML sitemap. Identify which pages earn organic impressions, backlinks and enquiries so nothing valuable is accidentally deleted or merged without a redirect." },
      { t: "h2", text: "2. Build a one-to-one 301 redirect map" },
      { t: "p", text: "Every changed URL must point directly to its closest topical equivalent with a single permanent redirect—never a multi-hop chain and never a lazy redirect of every old article to the home page. You can generate clean Next.js, Nginx and Apache rules in seconds with our free [Redirect Map Generator](/tools/redirect-map-generator)." },
      { t: "h2", text: "3. Preserve heading hierarchy, canonicals and schema" },
      { t: "ul", items: [
        "**Canonical alignment:** Enforce one preferred host (for example `https://www.devntomsolutions.com`) and self-referencing canonical URLs across every indexable route.",
        "**Clean H1 and metadata:** Ensure titles, meta descriptions and single `<h1>` headings render in initial server HTML rather than waiting for client-side JavaScript.",
        "**Unified JSON-LD:** Keep `Organization`, `Service`, `BreadcrumbList` and `FAQPage` markup consistent across all upgraded routes.",
      ] },
      { t: "h2", text: "4. Verify live status codes and Search Console after launch" },
      { t: "ol", items: [
        "Confirm `robots.txt` allows crawling and `/sitemap.xml` returns HTTP 200 with only live canonical URLs.",
        "Test old high-traffic URLs to verify they return `301` or `308` straight to their destination.",
        "Monitor Search Console coverage, Core Web Vitals and 404 logs daily for the first two weeks.",
      ] },
      { t: "callout", title: "Migration speed + architecture compounding", text: "Pair a clean redirect map with faster server rendering and Core Web Vitals optimization to turn a redesign into a ranking lift rather than a traffic dip." },
      { t: "p", text: "Planning a redesign or domain consolidation? Read how our [SEO Optimization team](/services/seo-optimization) handles technical migrations or [request a pre-launch audit](/contact#contact-form)." },
    ],
  },

  /* ───────────────────────── 15 ───────────────────────── */
  {
    slug: "html-css-animations-to-mp4-video-without-screen-recording",
    title: "How to turn HTML and CSS animations into clean MP4 videos without screen recording",
    excerpt: "Screen recordings drop frames, blur crisp typography, and pick up browser clutter. Here is why frame-by-frame browser rendering gives you sharper product reels.",
    category: "Web Development",
    tags: ["HTML to MP4", "CSS Animation", "Canvas", "Product Demos"],
    date: "2026-12-01",
    author: AUTHOR,
    seoTitle: "HTML & CSS Animations to MP4 Video Without Screen Recording",
    seoDescription: "Learn how frame-by-frame browser rendering turns HTML, CSS keyframes, Canvas, and Web Audio into crisp 9:16 Reels and 16:9 MP4 videos.",
    body: [
      { t: "p", text: "If you have ever coded a clean hero section, an animated pricing reveal, or a live HTML5 Canvas graphic and wanted to share it on Instagram Reels or LinkedIn, you probably opened a screen recorder first. Five minutes later you noticed the problems: uneven frame pacing whenever another tab woke up, soft video compression around small numbers, and awkward cropping when trying to turn a widescreen layout into a vertical 9:16 clip." },
      { t: "h2", text: "Why screen recorders struggle with crisp UI motion" },
      { t: "p", text: "Screen recording works against the clock in real time. If one complex CSS blur or shadow takes 28 milliseconds to paint on a laptop, a 60 FPS screen capture drops a frame and moves on. Your viewer sees a slight stutter right in the middle of a smooth reveal." },
      { t: "p", text: "When you step a browser timeline frame by frame instead, time waits for the browser to finish painting every pixel:" },
      { t: "ul", items: [
        "**Exact frame pacing:** Frame 45 renders completely before the clock advances to frame 46, so 30 FPS or 60 FPS exports never stutter.",
        "**Exact aspect ratios:** You can lay out a full 1920×1080 interface and crop one clean 1080×1920 vertical window around the component you want to highlight.",
        "**No browser chrome:** No tabs, scrollbars, or stray mouse cursors sneak into the shot.",
      ] },
      { t: "h2", text: "What breaks when people try DIY HTML-to-video scripts" },
      { t: "p", text: "Teams often spin up headless Chrome scripts and still run into surprises. The three things that trip up most custom exports are external images without CORS headers (which blank out a canvas during export), animations driven by real wall-clock `Date.now()` instead of `requestAnimationFrame` timestamps, and missing audio capture when a scene plays Web Audio sound effects." },
      { t: "callout", title: "Design once for vertical and widescreen", text: "Keep your key headline, number counter, or UI card inside a centered safe zone so the same HTML template crops cleanly into 9:16 Reels, 16:9 Landscape, and 1:1 Square posts." },
      { t: "h2", text: "Convert HTML files locally without uploading client work" },
      { t: "p", text: "Many product demos contain unreleased copy or internal dashboards that should not be uploaded to third-party render servers. You can run the whole export locally on your laptop or phone using our [HTML to MP4 Video Studio](/tools/html-to-video-converter). Drop in an `.html` file with inline CSS, JavaScript, Canvas, or SFX audio, scrub the preview timeline, pick Reels or Landscape, and download an H.264 MP4 straight from your browser." },
      { t: "p", text: "Need automated video generation wired into a product feed or marketing workflow? [Talk to our engineering team](/contact#contact-form) about building a custom pipeline." },
    ],
  },

  /* ───────────────────────── 16 ───────────────────────── */
  {
    slug: "google-title-pixel-width-and-meta-descriptions",
    title: "Why Google cuts off your page titles (and how to write snippets people click)",
    excerpt: "Character counts lie because an uppercase W takes more room than an i. Here is how pixel truncation works and how to write titles Google keeps intact.",
    category: "Digital Marketing",
    tags: ["SERP", "Meta Titles", "CTR", "On-Page SEO"],
    date: "2026-12-03",
    author: AUTHOR,
    seoTitle: "Google Title Pixel Width & Meta Descriptions Explained",
    seoDescription: "Understand Google desktop and mobile pixel limits so your page titles never get cut off mid-word, and write meta snippets that earn clicks.",
    body: [
      { t: "p", text: "Write a 58-character title tag and feel pretty safe about it—only to watch Google slice off your brand name or city with an ellipsis (`...`) in live search results. That happens because Google does not count characters. It measures **rendered pixel width** in the search result font." },
      { t: "h2", text: "Pixel limits matter more than character counts" },
      { t: "p", text: "On desktop, Google typically clips titles around **580 to 600 pixels**. On mobile, wrapping gives slightly different breaks, while descriptions generally hold up to roughly **920 pixels on desktop** and **680 pixels on mobile** before truncating." },
      { t: "ul", items: [
        "**Wide letters eat space fast:** Words packed with `W`, `M`, `G`, or ALL CAPS hit the pixel ceiling long before 60 characters.",
        "**Pipe separators add bulk:** Putting `| Your Very Long Agency Name Ltd` at the end of every page often pushes the useful keyword off-screen or causes Google to rewrite the title.",
        "**Front-load what searchers care about:** Put the service, city, or problem in the first 35 to 45 characters so mobile and desktop users always see it.",
      ] },
      { t: "h2", text: "Why Google rewrites titles anyway" },
      { t: "p", text: "Even a short title can be rewritten if it does not match the visible `<h1>` on the page, repeats the same keyword three times, or uses generic boilerplate across dozens of URLs. Keep your `<title>` and `<h1>` aligned around the same clear promise—they do not have to be word-for-word identical, just obviously about the same topic." },
      { t: "h2", text: "A quick pattern that consistently improves clicks" },
      { t: "ol", items: [
        "**Start with the exact intent:** e.g. `ZATCA QR Code Generator` instead of `Welcome to Our Free Tax Utility`.",
        "**Add one concrete qualifier:** e.g. `(Saudi TLV Base64)` or `for Lahore, Riyadh & London`.",
        "**Use the meta description for proof and next step:** Mention price transparency, speed, currency, or what happens on the page instead of repeating the title.",
      ] },
      { t: "p", text: "Before you publish, test your exact title, breadcrumb, and description side by side for desktop and mobile in our [SEO Meta & SERP Preview tool](/tools/seo-meta-serp-preview). You can also review our [SEO Optimization service](/services/seo-optimization) if your rankings and click-through rates have stalled." },
    ],
  },

  /* ───────────────────────── 17 ───────────────────────── */
  {
    slug: "json-ld-schema-markup-for-google-and-ai-search",
    title: "JSON-LD schema markup in plain English: helping Google and AI search understand you",
    excerpt: "Search engines and AI assistants no longer guess what a page is about when you tell them directly. Here are the five schema types worth adding first.",
    category: "Digital Marketing",
    tags: ["Schema.org", "JSON-LD", "Technical SEO", "AEO"],
    date: "2026-12-05",
    author: AUTHOR,
    seoTitle: "JSON-LD Schema Markup Guide for Google & AI Search",
    seoDescription: "A plain-English guide to the five Schema.org JSON-LD types—Organization, Service, FAQPage, Article, and BreadcrumbList—that help search and AI cite you.",
    body: [
      { t: "p", text: "Humans read a service page and immediately spot your company name, phone number, city, price range, and FAQs. Search crawlers and AI answer engines have to parse messy HTML to piece those same facts together—unless you hand them a clean JSON-LD summary right inside the page." },
      { t: "h2", text: "What JSON-LD actually is (no jargon)" },
      { t: "p", text: "JSON-LD is a small `<script type=\"application/ld+json\">` block placed in your HTML. Visitors never see it on the screen, while search engines read it in milliseconds as structured facts using the shared Schema.org vocabulary." },
      { t: "h2", text: "The five schema types that cover 90% of business websites" },
      { t: "ul", items: [
        "**Organization / LocalBusiness:** Confirms your official name, logo, domain, phone numbers, social profiles, and office cities such as Lahore, Riyadh, or London.",
        "**Service:** Links each service page cleanly back to your organization and specifies what you deliver and which countries you serve.",
        "**FAQPage:** Marks up your real visible questions and answers so search engines and AI summaries can quote accurate answers verbatim.",
        "**BreadcrumbList:** Clarifies where the page sits in your site hierarchy instead of showing ugly raw query paths in search results.",
        "**BlogPosting / Article:** Gives guides a clear headline, author, publish date, and updated date.",
      ] },
      { t: "callout", title: "Never put invisible claims in schema", text: "Every price, FAQ answer, address, or rating in your JSON-LD must match visible text on the exact same URL. Mismatched or spammy schema gets ignored—or triggers manual penalties." },
      { t: "h2", text: "Connect your nodes with consistent @id URLs" },
      { t: "p", text: "Instead of repeating your whole company profile on every sub-page, give your organization one stable `@id` such as `https://www.devntomsolutions.com/#organization` in your global layout, then reference that `@id` inside every Service, Article, and WebApplication node." },
      { t: "p", text: "Want clean structured data without writing JSON brackets by hand? Generate valid FAQ, LocalBusiness, Service, Article, and Breadcrumb blocks in seconds using our [JSON-LD Schema Generator](/tools/schema-markup-generator)." },
    ],
  },

  /* ───────────────────────── 18 ───────────────────────── */
  {
    slug: "whatsapp-automation-for-sales-and-support-teams",
    title: "WhatsApp automation without sounding like a robot: how service teams handle more enquiries",
    excerpt: "In Pakistan, Saudi Arabia, and the UK, customers message on WhatsApp long before they fill out a long form. Here is how to reply faster without losing the human touch.",
    category: "AI Automation",
    tags: ["WhatsApp", "AI Automation", "Lead Routing", "CRM"],
    date: "2026-12-07",
    author: AUTHOR,
    featured: true,
    seoTitle: "WhatsApp Automation for Sales & Support Without Sounding Robotic",
    seoDescription: "Practical ways service businesses across Pakistan, Saudi Arabia, and the UK speed up WhatsApp replies, pre-qualify leads, and sync chats to a CRM.",
    body: [
      { t: "p", text: "Across Lahore, Riyadh, Dubai, and London service businesses, WhatsApp is where serious buyers actually start talking. The problem is rarely getting that first message—it is replying within five minutes when three enquiries land during a meeting, and remembering to log them into a CRM before they go cold." },
      { t: "h2", text: "Start before the first reply with pre-filled context" },
      { t: "p", text: "Most teams paste a plain phone number on their website and wait for messages that simply say `Hi`. Your staff then spend four back-and-forth texts asking which service or branch the customer needs. A pre-filled `wa.me` link solves half of that friction before automation even begins—the user taps once and their starter message already includes the product, campaign, or city." },
      { t: "p", text: "You can create clean click-to-chat URLs and printable QR codes for packaging, menus, and storefront desks with our [WhatsApp Link & QR Generator](/tools/whatsapp-link-qr-generator)." },
      { t: "h2", text: "Where automation helps (and where humans should step in)" },
      { t: "ul", items: [
        "**Instant acknowledgment & hours check:** Confirm the message landed and let after-hours callers know when an engineer or specialist comes online.",
        "**Two-question routing:** Ask only what routes the chat—for example service type or city—instead of forcing a 10-step menu tree.",
        "**Grounded FAQ answers:** Let an AI assistant answer routine questions like office address, shipping windows, or tax invoice requirements straight from your verified docs.",
        "**Clean human handoff:** The moment a buyer asks for custom pricing, complains, or sends a document, push the chat summary into your CRM and notify the owner.",
      ] },
      { t: "quote", text: "Customers forgive waiting twenty minutes for a thoughtful person; they rarely forgive fighting a five-step menu bot that keeps asking the wrong question." },
      { t: "h2", text: "Log every enquiry automatically" },
      { t: "p", text: "Even if a real person handles the entire conversation, use the official WhatsApp Business API webhook so new contacts, transcripts, and enquiry tags land in your CRM or Google Sheet automatically. If you want to connect WhatsApp, forms, and AI qualification into one pipeline, explore our [AI Automation services](/services/ai-automation) or [message our team](/contact#contact-form)." },
    ],
  },

  /* ───────────────────────── 19 ───────────────────────── */
  {
    slug: "gross-margin-vs-markup-pricing-mistakes",
    title: "Margin vs. markup: the simple pricing mistake that quietly eats your profit",
    excerpt: "Adding 30% on top of cost does not give you a 30% profit margin. Here is how mixing the two hurts wholesale quotes, retainers, and discounts.",
    category: "Business Growth",
    tags: ["Pricing", "Gross Margin", "Invoicing", "Operations"],
    date: "2026-12-08",
    author: AUTHOR,
    seoTitle: "Gross Margin vs Markup: Avoiding Pricing Mistakes on Quotes",
    seoDescription: "Understand the difference between profit margin and markup, how discounts shrink margin faster than expected, and how VAT/GST affects invoice pricing.",
    body: [
      { t: "p", text: "One of the quickest ways profitable-looking orders lose money is confusing **markup** with **gross margin**. It happens in wholesale trading, agencies pricing contractor hours, and e-commerce stores running seasonal sales." },
      { t: "h2", text: "Why 30% markup is not 30% margin" },
      { t: "p", text: "Suppose a product or project delivery costs you **1,000 SAR** (or PKR / GBP). If you want a 30% markup, you add 30% of 1,000 and quote **1,300**. Your profit is 300. Divide 300 by the selling price of 1,300 and your actual gross margin is **23.1%**, not 30%." },
      { t: "p", text: "If your target was truly a **30% gross margin**, you need to divide your cost by `(1 - 0.30)`: `1,000 / 0.70 = 1,428.57`—which equals a **42.9% markup**." },
      { t: "h2", text: "The discount trap" },
      { t: "p", text: "Discounts look smaller than they are because they come off the selling price while your cost stays locked. On that same 1,428.57 quote at 30% margin, offering a 15% discount drops the net price to 1,214.28. Your profit shrinks from 428.57 down to 214.28—you just gave away **half your gross profit**, not 15% of it." },
      { t: "callout", title: "Never count VAT or GST as revenue", text: "Whether you invoice with 15% Saudi VAT, 18% Pakistan sales tax, or 20% UK VAT, tax sits on top of your discounted net price and belongs to the tax authority. Calculate margin strictly on pre-tax net amounts." },
      { t: "h2", text: "Test every quote before sending" },
      { t: "p", text: "Before locking in wholesale tiers, agency retainers, or promotional discounts, run the numbers through our free [Margin & Invoice Calculator](/tools/invoice-margin-calculator). If your team manages multi-warehouse pricing rules, tiered discounts, or automated invoicing, we also build custom billing and ERP workflows through our [custom software engineering](/services/custom-software-development) practice." },
    ],
  },

  /* ───────────────────────── 20 ───────────────────────── */
  {
    slug: "how-to-calculate-website-and-automation-roi",
    title: "How to tell if a website rebuild or AI workflow will actually pay for itself",
    excerpt: "Pretty mockups do not justify a budget—payback months do. Here is a plain spreadsheet formula to model real return before you spend.",
    category: "Business Growth",
    tags: ["ROI", "Payback Period", "Websites", "AI Automation"],
    date: "2026-12-09",
    author: AUTHOR,
    seoTitle: "How to Calculate Website & AI Automation ROI Before Building",
    seoDescription: "A straightforward formula using gross margin, conversion lift, and staff hours saved to estimate payback period before funding a website or AI project.",
    body: [
      { t: "p", text: "Founders rightly hesitate before approving a new website or internal automation build. Proposals often talk in vague adjectives—modern, fast, scalable—without showing how many months it takes for the project to pay back its cost in real cash." },
      { t: "h2", text: "Two honest ways software earns its keep" },
      { t: "ul", items: [
        "**Revenue lift (websites & stores):** Improving conversion rate on existing traffic or paid campaigns multiplies orders without increasing ad spend.",
        "**Time and error savings (automation & portals):** Cutting repetitive copy-paste work, faster lead response, and eliminating manual invoicing mistakes frees skilled staff for revenue-producing work.",
      ] },
      { t: "h2", text: "Use gross profit, never top-line revenue" },
      { t: "p", text: "If a redesign brings an extra 20,000 SAR in monthly sales at a 35% gross margin, the cash actually available to pay back the project is **7,000 SAR per month**, not 20,000. On a 28,000 SAR build, break-even happens in **4 months**, leaving eight months of net gain in year one." },
      { t: "h2", text: "What usually breaks an ROI forecast" },
      { t: "ol", items: [
        "**Optimizing a zero-traffic site:** A 2× conversion improvement on 80 monthly visits barely moves the needle—pair website work with search or paid distribution.",
        "**Automating a broken process:** Turning a confusing manual workflow into automated confusion only produces mistakes faster.",
        "**Over-building Phase 1:** Shipping a 6-month monolith delays payback; launch the core revenue or time-saving piece in weeks first.",
      ] },
      { t: "p", text: "Plug your own traffic, margin, or weekly staff hours into our [ROI & Break-Even Calculator](/tools/roi-break-even-calculator), then compare budget ranges by country in the [Website Cost Calculator](/tools/website-cost-calculator)." },
    ],
  },

  /* ───────────────────────── 21 ───────────────────────── */
  {
    slug: "mobile-first-web-design-mistakes-that-cost-leads",
    title: "Seven mobile website mistakes that quietly cost you leads",
    excerpt: "Most visitors open your site on a phone first, yet many pages are still designed on wide monitors and squeezed down at the end. Spot these seven leaks early.",
    category: "Web Development",
    tags: ["Mobile UX", "UI/UX Design", "Conversion", "Responsive"],
    date: "2026-12-10",
    author: AUTHOR,
    seoTitle: "7 Mobile-First Web Design Mistakes That Cost You Leads",
    seoDescription: "Fix the seven mobile UX mistakes—tiny tap targets, hidden CTAs, heavy hero scripts, and cramped tables—that make mobile visitors bounce before enquiring.",
    body: [
      { t: "p", text: "Look at analytics for almost any service business in Pakistan, Saudi Arabia, or the UK and more than 65% of first visits come from mobile phones. Yet teams still review website mockups on 27-inch monitors and treat mobile as a quick shrink-to-fit step right before launch." },
      { t: "h2", text: "The seven mobile leaks we fix most often" },
      { t: "ol", items: [
        "**No clear value or button in the first screen:** Oversized badges and padding push the main headline and CTA below the fold on a 390px phone screen.",
        "**Tiny tap targets stacked too close:** Links and filter chips smaller than 40px high lead to mis-taps and frustrated exits.",
        "**Desktop-sized tables and forms overflowing sideways:** One uncontained `<table>` or wide code snippet creates horizontal scroll across the entire page.",
        "**Heavy autoplay video or unoptimized hero images:** Burning 6 MB over mobile 4G delays First Contentful Paint long enough for visitors to hit Back.",
        "**Sticky bars eating half the viewport:** A tall header, cookie banner, and floating chat bubble together can leave only 40% of the screen readable.",
        "**Wrong mobile keyboard types:** Email fields without `type=\"email\"` or phone inputs without `type=\"tel\"` force extra typing on touchscreens.",
        "**Hard-to-tap phone and WhatsApp links:** Expecting someone on a phone to highlight and copy a phone number instead of offering a direct `tel:` or `wa.me` tap.",
      ] },
      { t: "callout", title: "Test on a real mid-range phone over 4G", text: "Chrome DevTools responsive mode is helpful for layout checks, but testing on an actual phone catches thumb-reach issues, font legibility, and real JavaScript lag immediately." },
      { t: "p", text: "Want an honest mobile UX review of your current site? Explore how our [UI/UX Design](/services/ui-ux-design) and [Website Development](/services/website-development) teams design mobile-first from day one, or [send us your URL](/contact#contact-form)." },
    ],
  },

  /* ───────────────────────── 22 ───────────────────────── */
  {
    slug: "ai-customer-support-knowledge-base-setup",
    title: "How to set up an AI support assistant that answers from your docs without guessing",
    excerpt: "Generic chatbots make things up when they do not know an answer. Here is how to ground an assistant strictly on your policies, prices, and help articles.",
    category: "AI Automation",
    tags: ["AI Support", "RAG", "Knowledge Base", "Customer Experience"],
    date: "2026-12-12",
    author: AUTHOR,
    seoTitle: "Build an AI Support Assistant Grounded in Your Real Docs",
    seoDescription: "Stop AI support bots from hallucinating policies or prices by organizing clean source docs, strict retrieval boundaries, and smooth human escalation.",
    body: [
      { t: "p", text: "Every business owner has seen a horror story where a website chat widget invents a discount, promises next-day delivery to another continent, or quotes an outdated policy. Almost every time, the issue is not the AI model itself—it is dropping an AI layer onto messy, contradictory documents without clear guardrails." },
      { t: "h2", text: "Clean your source material before touching prompts" },
      { t: "p", text: "An AI assistant is only as accurate as the files it retrieves from. Before connecting a model, do a one-afternoon cleanup:" },
      { t: "ul", items: [
        "**Pick one source of truth per topic:** Delete old PDF price lists from 2024 so retrieval never mixes legacy rates with current pricing.",
        "**Write answers as clear Q&A blocks:** Short, explicit paragraphs around shipping zones, refund rules, VAT invoicing, and booking windows retrieve far more cleanly than 40-page brochures.",
        "**Tag regional rules separately:** If your Riyadh branch offers different turnaround times or payment methods than London or Lahore, label them clearly.",
      ] },
      { t: "h2", text: "Teach the assistant when to say “I’ll check with the team”" },
      { t: "p", text: "Configure strict grounding instructions so the assistant answers **only** from retrieved snippets and cites or links to the exact policy page. When confidence is low—or the user asks for an account refund, custom quote, or complaint—the assistant should collect their name and contact detail and escalate straight to a person." },
      { t: "callout", title: "Review real transcripts every Friday", text: "Read twenty real support conversations a week for the first month. Every time the assistant hesitates, add one clear paragraph to your knowledge base—accuracy climbs fast." },
      { t: "p", text: "Looking to deploy a grounded support or internal knowledge assistant safely? See our [AI Automation capabilities](/services/ai-automation) or [book a scoping call](/contact#contact-form)." },
    ],
  },

  /* ───────────────────────── 23 ───────────────────────── */
  {
    slug: "multi-currency-and-vat-checkout-engineering",
    title: "Building e-commerce checkouts for Saudi Arabia, UAE, Pakistan and the UK: tax and currency lessons",
    excerpt: "Selling across borders means handling 3-decimal currencies, ZATCA QR invoices, VAT-inclusive vs exclusive pricing, and regional payment habits cleanly.",
    category: "Web Development",
    tags: ["E-commerce", "VAT", "ZATCA", "Multi-currency"],
    date: "2026-12-13",
    author: AUTHOR,
    seoTitle: "Multi-Currency & VAT Checkout Lessons for KSA, UAE, PK & UK",
    seoDescription: "Engineering lessons for cross-border checkouts: handling 15% ZATCA VAT, 5% UAE VAT, 18% Pakistan sales tax, 20% UK VAT, rounding, and local payment rails.",
    body: [
      { t: "p", text: "A single-currency checkout is straightforward until a business expands across Lahore, Riyadh, Dubai, and London. Suddenly a storefront that assumed two decimal places, one flat tax rate, and card-only payments starts producing penny mismatches on invoices and abandoned carts." },
      { t: "h2", text: "Four engineering details that trip up regional checkouts" },
      { t: "ol", items: [
        "**Inclusive vs. exclusive tax display:** UK and GCC shoppers usually expect shelf prices to already include VAT (20% UK, 15% KSA, 5% UAE), while B2B quotes often show net amounts plus tax at checkout.",
        "**Rounding precision:** Bahrain (BHD) and Oman (OMR) use three decimal places (`1.000` = 1,000 fils/baisa), whereas SAR, AED, GBP, and PKR use two or whole units. Never hardcode `toFixed(2)` across currencies.",
        "**ZATCA QR compliance on Saudi receipts:** Simplified B2C tax invoices in Saudi Arabia must render a valid TLV Base64 QR code containing seller name, 15-digit VAT number, ISO timestamp, total, and VAT amount.",
        "**Local payment preferences:** Supporting Mada and Apple Pay in Saudi Arabia, cash-on-delivery verification workflows in Pakistan, and Stripe/Faster Payments in the UK lifts completed checkouts noticeably.",
      ] },
      { t: "h2", text: "Verify tax math with zero guesswork" },
      { t: "p", text: "Store exact integer minor units (halalas, pence, fils, or paisas) in your database rather than floating-point numbers, and calculate tax per line or invoice consistently according to your accountant's rule. You can sanity-check country VAT splits anytime with our [VAT & Sales Tax Calculators](/tools/vat-calculator) or validate Saudi invoice payloads in the [ZATCA QR Code Generator](/tools/zatca-qr-code-generator)." },
      { t: "p", text: "Building a regional storefront or custom ERP billing engine? Talk with our teams in [Riyadh](/locations/riyadh), [Lahore](/locations/lahore), and [London](/locations/london) via [/contact](/contact#contact-form)." },
    ],
  },

  /* ───────────────────────── 24 ───────────────────────── */
  {
    slug: "why-your-website-gets-traffic-but-no-enquiries",
    title: "Lots of visitors, almost no leads: five reasons your traffic is not converting",
    excerpt: "When search clicks and ad traffic arrive but the inbox stays quiet, the problem is rarely volume—it is trust, clarity, or friction on the page.",
    category: "Digital Marketing",
    tags: ["Conversion", "CRO", "Landing Pages", "Lead Generation"],
    date: "2026-12-15",
    author: AUTHOR,
    featured: true,
    seoTitle: "High Website Traffic, No Leads? 5 Conversion Leaks to Fix",
    seoDescription: "Diagnose why website visitors leave without enquiring—from vague headlines and slow forms to missing pricing context and buried WhatsApp links.",
    body: [
      { t: "p", text: "It is frustrating to watch Google Search Console impressions and paid ad clicks climb every week while enquiries stay flat. More ad spend rarely fixes that. When visitors arrive and leave silently, something on the page is creating doubt or friction in the first thirty seconds." },
      { t: "h2", text: "Five conversion leaks we see on almost every audit" },
      { t: "ol", items: [
        "**A headline anyone could copy:** Phrases like *“Innovative Digital Partner for Modern Brands”* force visitors to scroll three screens just to find out what you actually build or sell.",
        "**No pricing context at all:** Buyers hate feeling trapped into a sales call just to learn whether a project starts at $800 or $25,000. Even indicative ranges or a quick [cost estimator](/tools/website-cost-calculator) qualifies leads better.",
        "**Generic stock proof instead of real specifics:** Real project details, actual city names, response times (`within one business day`), and honest limits build way more confidence than anonymous five-star badges.",
        "**One giant 12-field form and no fast channel:** Some people want to email a brief; others want a 2-minute WhatsApp sanity check before sharing details.",
        "**Slow mobile rendering or broken scripts:** If a mobile visitor taps *Send message* and nothing happens for two seconds, they assume the site is broken.",
      ] },
      { t: "h2", text: "A 48-hour fix you can run this week" },
      { t: "p", text: "Pick your top-traffic service or landing page. Rewrite the hero `<h1>` and subtitle so a stranger knows **what you do, who it is for, and how quickly you reply** in five seconds. Add a transparent FAQ covering timeline and cost, and place one clear form or WhatsApp CTA directly underneath. For a complete launch check, pair this with our [landing page conversion checklist](/blog/landing-page-conversion-checklist)." },
      { t: "p", text: "Want fresh eyes on a page that gets clicks without enquiries? [Send us the link](/contact#contact-form) or explore our [Digital Marketing](/services/digital-marketing) and [UI/UX Design](/services/ui-ux-design) work." },
    ],
  },
];

/* ---- helpers ---- */
export const wordCount = (p: Post) =>
  p.body.reduce((n, b) => {
    const text = b.t === "ul" || b.t === "ol" ? b.items.join(" ") : b.t === "callout" ? b.title + " " + b.text : b.t === "code" ? "" : b.text;
    return n + text.split(/\s+/).filter(Boolean).length;
  }, 0);
export const readingMins = (p: Post) => Math.max(1, Math.round(wordCount(p) / 220));
export const toMeta = (p: Post): PostMeta => ({ slug: p.slug, title: p.title, excerpt: p.excerpt, category: p.category, tags: p.tags, date: p.date, featured: p.featured, readMins: readingMins(p) });
export const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/* ---- the only functions the pages call: swap their bodies for a database or CMS later ---- */
export async function getAllPosts(): Promise<Post[]> {
  return [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
}
export async function getPost(slug: string): Promise<Post | null> {
  return POSTS.find((p) => p.slug === slug) ?? null;
}
export async function getRelated(post: Post, n = 3): Promise<Post[]> {
  const score = (p: Post) => (p.category === post.category ? 2 : 0) + p.tags.filter((t) => post.tags.includes(t)).length;
  return (await getAllPosts()).filter((p) => p.slug !== post.slug).sort((a, b) => score(b) - score(a) || b.date.localeCompare(a.date)).slice(0, n);
}
