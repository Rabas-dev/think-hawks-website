// ─── Services ────────────────────────────────────────────────────────────────

export interface ServiceItem {
  id: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  description: string;
  overview: string;
  idealFor: string;
  icon: string;
  category: string;
  color: string;
  iconColor: string;
  benefits: string[];
  deliverables: { title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
}

export const services: ServiceItem[] = [
  {
    id: "social-media-marketing",
    title: "Social Media Marketing",
    seoTitle: "Social Media Marketing Agency in Lahore & Global",
    seoDescription:
      "Full-service social media marketing in Lahore and worldwide. Strategy, Reels, content calendars, and community management across Instagram, Facebook, LinkedIn, and TikTok.",
    description:
      "Build a powerful social presence that drives engagement, brand awareness, and real business growth across all major platforms.",
    overview:
      "Social media marketing with Think Hawks combines platform-specific content production, monthly editorial calendars, short-form Reels, and active community management across Instagram, Facebook, LinkedIn, and TikTok. Rather than chasing vanity follower counts, every post and campaign is structured to build brand authority, drive qualified profile visits, and convert attention into inquiries or store sales.",
    idealFor:
      "Consumer brands, D2C e-commerce stores, clinics, restaurants, and B2B firms wanting consistent visibility and lead generation across social channels.",
    icon: "Share2",
    category: "Digital Marketing",
    color: "from-blue-500/10 to-blue-600/10",
    iconColor: "text-blue-600",
    benefits: [
      "Increased brand awareness",
      "Higher engagement rates",
      "Targeted audience growth",
      "Content strategy & creation",
    ],
    deliverables: [
      { title: "Channel Audit & Content Pillars", detail: "Audience research, competitor benchmarking, and a repeatable monthly content framework." },
      { title: "Design, Copy & Short-Form Video", detail: "Scroll-stopping carousels, static creatives, and Reels/TikTok scripts aligned to your brand voice." },
      { title: "Publishing & Community Management", detail: "Scheduled posting at peak engagement windows plus timely replies to comments and DMs." },
      { title: "Monthly Growth & Attribution Reporting", detail: "Tracking saves, shares, reach, link clicks, and social-assisted leads or sales." },
    ],
    faqs: [
      {
        question: "Which social media platforms does Think Hawks manage?",
        answer: "We manage Instagram, Facebook, LinkedIn, TikTok, and YouTube Shorts, selecting the 2–4 platforms where your specific buyers actually spend time.",
      },
      {
        question: "How many posts per month are included?",
        answer: "Our Starter plan includes 10 posts across 2 platforms, Growth includes 30 posts across 4 platforms, and Enterprise packages scale with custom Reels and video production.",
      },
      {
        question: "How soon does organic social media show measurable results?",
        answer: "Most brands see stronger reach, saves, and profile actions within 30–60 days, with compounding lead flow over 90 days when paired with paid amplification.",
      },
    ],
  },
  {
    id: "seo",
    title: "Search Engine Optimization",
    seoTitle: "SEO Agency in Lahore — Technical, Local & AI Search SEO",
    seoDescription:
      "Data-driven SEO services in Lahore and globally. Technical SEO audits, on-page optimization, local Google Business Profile ranking, link acquisition, and AI Overview visibility.",
    description:
      "Dominate search rankings with technical SEO, content optimization, and link building strategies that drive organic traffic.",
    overview:
      "Think Hawks delivers full-stack Search Engine Optimization (SEO) covering crawlability, Core Web Vitals, schema markup, topical content architecture, local Google Business Profile rankings, and AI search readiness for Google AI Overviews, ChatGPT, and Perplexity. We fix the technical foundation first, then target commercial-intent keywords that bring qualified leads and e-commerce revenue.",
    idealFor:
      "Service businesses, SaaS teams, clinics, and Shopify or WordPress stores looking to lower paid acquisition costs through compounding organic search traffic.",
    icon: "Search",
    category: "Digital Marketing",
    color: "from-primary/10 to-primary-light/10",
    iconColor: "text-primary",
    benefits: [
      "Higher search rankings",
      "Increased organic traffic",
      "Technical SEO audits",
      "Local SEO optimization",
    ],
    deliverables: [
      { title: "Technical SEO & Indexation Audit", detail: "Fixing crawl errors, canonicals, XML sitemaps, redirect chains, mobile parity, and Core Web Vitals (LCP, INP, CLS)." },
      { title: "Keyword Mapping & Content Architecture", detail: "Mapping high-intent commercial and informational queries into hub-and-spoke topic clusters without cannibalization." },
      { title: "Schema Markup & GEO Optimization", detail: "Structured JSON-LD (Organization, Service, Article, Product) and extractable answer blocks for Google AI Overviews and LLMs." },
      { title: "Local SEO & Authority Link Building", detail: "Google Business Profile optimization, local citations, and white-hat editorial backlinks." },
    ],
    faqs: [
      {
        question: "How long does SEO take to produce qualified leads?",
        answer: "Technical fixes and Google Business Profile improvements can lift impressions within 4–8 weeks, while competitive commercial rankings typically compound over 3–6 months.",
      },
      {
        question: "Do you optimize for AI Overviews, ChatGPT, and Perplexity too?",
        answer: "Yes. Alongside classic Google rankings, we implement clean SSR HTML, Schema.org entities, extractable answer blocks, and llms.txt discovery so AI engines can accurately cite your brand.",
      },
      {
        question: "Do you offer local SEO in Lahore as well as international SEO?",
        answer: "Yes. We rank local Pakistani businesses in Lahore, Karachi, and Islamabad map packs as well as international B2B and e-commerce brands targeting the UK, US, UAE, Canada, and Australia.",
      },
    ],
  },
  {
    id: "content-marketing",
    title: "Content Marketing",
    seoTitle: "Content Marketing & SEO Copywriting Agency",
    seoDescription:
      "Authority-building content marketing services: SEO blog articles, pillar pages, landing page copy, email newsletters, and video scripts engineered for conversions and AI citations.",
    description:
      "Craft compelling content that educates your audience, builds authority, and converts visitors into loyal customers.",
    overview:
      "Our content marketing team plans, writes, and distributes research-backed articles, pillar guides, conversion copy, email newsletters, and short-form video scripts. Every piece is grounded in search intent, E-E-A-T credibility, and real buyer questions—built to rank in search engines, get cited in generative AI answers, and move readers toward booking a consultation.",
    idealFor:
      "B2B companies, agencies, healthcare providers, and e-commerce brands building long-term topical authority and inbound pipeline.",
    icon: "FileText",
    category: "Digital Marketing",
    color: "from-teal-500/10 to-teal-600/10",
    iconColor: "text-teal-600",
    benefits: [
      "Blog & article writing",
      "Video script production",
      "Email newsletter campaigns",
      "Infographic creation",
    ],
    deliverables: [
      { title: "Editorial Strategy & Topic Clustering", detail: "Quarterly content roadmaps tied to buyer stages and high-margin service or product categories." },
      { title: "People-First SEO & GEO Articles", detail: "In-depth articles structured with clear headings, data tables, direct answers, and internal links." },
      { title: "Email Nurture & Newsletter Flows", detail: "Weekly insights and automated sequences that keep subscribers engaged and convert leads over time." },
      { title: "Video & Carousel Scripts", detail: "Hook-driven scripts for Reels, TikTok, and YouTube explainers that reinforce brand expertise." },
    ],
    faqs: [
      {
        question: "How do you ensure content ranks without sounding robotic or generic?",
        answer: "Every article starts with practitioner input, clear real-world examples, and clean structure—following Google's people-first standards rather than keyword-stuffed templates.",
      },
      {
        question: "How do you measure content marketing ROI?",
        answer: "We track organic landing-page leads, assisted conversions, email signups, and commercial keyword movement rather than vanity pageviews alone.",
      },
      {
        question: "Can you refresh and rewrite our existing underperforming blog posts?",
        answer: "Yes. Auditing and updating existing posts with better structure, current facts, and internal links is often the fastest path to page-one traffic.",
      },
    ],
  },
  {
    id: "website-development",
    title: "Website Development",
    seoTitle: "Custom Website Development Agency — Next.js & Modern Web",
    seoDescription:
      "High-performance custom website development in Lahore using Next.js, React, and Tailwind CSS. Fast Core Web Vitals, SEO-ready architecture, and conversion-focused UI.",
    description:
      "Custom, high-performance websites built with modern technology that look stunning and convert visitors into customers.",
    overview:
      "Think Hawks engineers custom websites using modern frameworks like Next.js, TypeScript, and Tailwind CSS—combining server-side rendering, sub-2-second load speeds, clean accessibility, and conversion-focused layouts. Every site ships with technical SEO foundations built in: semantic HTML, clean URLs, Schema.org structured data, security headers, and lead capture integration.",
    idealFor:
      "Growing startups, service firms, and established companies replacing slow templates with a fast, custom-built web presence.",
    icon: "Code2",
    category: "Web Development",
    color: "from-orange-500/10 to-orange-600/10",
    iconColor: "text-orange-600",
    benefits: [
      "Custom design & development",
      "Performance optimized",
      "Mobile-first responsive",
      "SEO-ready architecture",
    ],
    deliverables: [
      { title: "UX Architecture & Custom UI Design", detail: "Bespoke wireframes and responsive design systems crafted around your conversion funnel." },
      { title: "Next.js / SSR Engineering", detail: "Server-rendered pages optimized for Core Web Vitals (LCP, INP, CLS), clean DOM trees, and instant crawlability." },
      { title: "Technical SEO & Analytics Setup", detail: "Canonical tags, XML sitemaps, JSON-LD schema, GA4 event tracking, and CRM/email integrations." },
      { title: "Security Hardening & Launch QA", detail: "Strict CSP/HSTS headers, form rate-limiting, cross-device QA, and zero-downtime deployment." },
    ],
    faqs: [
      {
        question: "What tech stack do you use for custom websites?",
        answer: "We primarily build with Next.js, React, TypeScript, and Tailwind CSS for speed, server-side SEO rendering, and long-term maintainability.",
      },
      {
        question: "Are your websites SEO-ready at launch?",
        answer: "Yes. Clean semantic headings, canonical URLs, XML sitemaps, Open Graph metadata, JSON-LD structured data, and compressed responsive images are included out of the box.",
      },
      {
        question: "How long does a custom business website take to launch?",
        answer: "Most custom marketing and corporate websites take 3–6 weeks from discovery and copy approval to production launch.",
      },
    ],
  },
  {
    id: "wordpress-development",
    title: "WordPress Development",
    seoTitle: "WordPress & WooCommerce Development Services",
    seoDescription:
      "Custom WordPress and WooCommerce development in Lahore. Fast themes, clean plugin architecture, Core Web Vitals optimization, and secure SEO-ready builds.",
    description:
      "Professional WordPress sites with custom themes, plugins, and e-commerce solutions tailored to your business needs.",
    overview:
      "We build lightweight, secure WordPress and WooCommerce websites designed for teams that want full editorial control without bloated page-builder lag. From custom themes and WooCommerce checkout flows to speed tuning, caching, and security hardening, your WordPress site stays fast for visitors and clean for search crawlers.",
    idealFor:
      "Content publishers, service businesses, and online stores that prefer WordPress/WooCommerce's familiar CMS ecosystem.",
    icon: "Globe",
    category: "Web Development",
    color: "from-cyan-500/10 to-cyan-600/10",
    iconColor: "text-cyan-600",
    benefits: [
      "Custom theme development",
      "WooCommerce setup",
      "Plugin customization",
      "Speed optimization",
    ],
    deliverables: [
      { title: "Custom & Lightweight Theme Setup", detail: "Clean WordPress templates without unnecessary third-party script bloat." },
      { title: "WooCommerce & Payment Setup", detail: "Product catalogs, local Pakistani and international gateways, shipping zones, and tax rules." },
      { title: "Core Web Vitals & Caching Tuning", detail: "Image WebP conversion, database cleanup, asset deferral, and CDN configuration." },
      { title: "Security & Backup Hardening", detail: "Role permissions, firewall rules, automated backups, and safe update workflows." },
    ],
    faqs: [
      {
        question: "Can you speed up an existing slow WordPress website?",
        answer: "Yes. We audit heavy plugins, unoptimized images, render-blocking scripts, and hosting bottlenecks to dramatically improve LCP and INP scores.",
      },
      {
        question: "Should I choose WordPress/WooCommerce or Shopify for an online store?",
        answer: "Shopify is faster to launch and easier to maintain day to day, while WooCommerce gives maximum customization and zero platform transaction fees. We help you pick based on your team and catalog.",
      },
      {
        question: "Do you handle ongoing WordPress maintenance?",
        answer: "Yes, we offer monthly care covering core/plugin updates, uptime monitoring, security checks, and minor content edits.",
      },
    ],
  },
  {
    id: "landing-page-design",
    title: "Landing Page Design",
    seoTitle: "High-Converting Landing Page Design Services",
    seoDescription:
      "Conversion-focused landing page design for Google Ads, Meta Ads, and lead generation campaigns. Fast load speeds, clear messaging hierarchy, and A/B test readiness.",
    description:
      "High-converting landing pages designed with psychology-driven principles to maximize your campaign ROI.",
    overview:
      "Think Hawks designs and builds dedicated campaign landing pages engineered to turn paid ad clicks into qualified leads or purchases. Every page aligns message-match with your ad copy, puts a single clear offer above the fold, reinforces trust with real social proof, and loads fast on mobile devices to lower your cost per acquisition.",
    idealFor:
      "Brands running Google Ads, Meta Ads, or TikTok Ads that want higher conversion rates without increasing ad spend.",
    icon: "Layout",
    category: "Web Development",
    color: "from-pink-500/10 to-pink-600/10",
    iconColor: "text-pink-600",
    benefits: [
      "Conversion-focused design",
      "A/B testing ready",
      "Fast page load speed",
      "Lead capture forms",
    ],
    deliverables: [
      { title: "Conversion Copywriting & Wireframing", detail: "Clear value propositions, objection-handling sections, and friction-free CTAs." },
      { title: "Mobile-First Responsive Build", detail: "Designed for thumb-scrolling ad traffic with fast rendering and zero layout shift." },
      { title: "Form, WhatsApp & Pixel Tracking", detail: "Conversion events wired to GA4, Meta Pixel, Conversions API, and Google Ads." },
      { title: "A/B Variant Readiness", detail: "Modular hero and offer blocks structured for rapid headline and CTA split testing." },
    ],
    faqs: [
      {
        question: "Why use a dedicated landing page instead of sending ad traffic to our homepage?",
        answer: "Homepages serve multiple audiences and distractions. A dedicated landing page matches the exact ad promise and keeps visitors focused on one conversion action.",
      },
      {
        question: "How quickly can you deliver a campaign landing page?",
        answer: "Typically within 5–10 business days including copywriting, custom UI design, development, and tracking setup.",
      },
      {
        question: "Can landing pages connect directly to our CRM or WhatsApp?",
        answer: "Yes. We connect forms to email notifications, CRMs, Google Sheets, or direct WhatsApp lead flows.",
      },
    ],
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    seoTitle: "Graphic Design Services for Digital Brands & Campaigns",
    seoDescription:
      "High-impact graphic design for social media, paid ad creatives, pitch decks, packaging, and print. Fast turnaround tailored to conversion and brand consistency.",
    description:
      "Visually stunning designs that communicate your brand message with clarity, creativity, and professional polish.",
    overview:
      "Our creative team produces campaign graphics, social media visuals, performance ad creatives, pitch decks, and marketing collateral built to stand out in crowded feeds. Unlike generic template work, every asset is designed around visual hierarchy, clear typography, and your brand system so your ads and channels look unmistakably yours.",
    idealFor:
      "Marketing teams, e-commerce brands, and growing companies needing reliable, conversion-aware design output every week.",
    icon: "Palette",
    category: "Creative Services",
    color: "from-rose-500/10 to-rose-600/10",
    iconColor: "text-rose-600",
    benefits: [
      "Social media graphics",
      "Marketing materials",
      "Presentation design",
      "Print design",
    ],
    deliverables: [
      { title: "Paid Ad & Social Creative Kits", detail: "Static and carousel creatives built in Meta, TikTok, Google Display, and LinkedIn aspect ratios." },
      { title: "Sales Decks & Company Profiles", detail: "Clean, persuasive PDF and slide presentations for B2B pitches and investor meetings." },
      { title: "E-commerce Product & A+ Visuals", detail: "Store banners, comparison graphics, and marketplace A+ imagery that lift add-to-cart rates." },
      { title: "Print & Packaging Collateral", detail: "Brochures, flyers, stationery, and unboxing inserts delivered print-ready." },
    ],
    faqs: [
      {
        question: "How fast is your graphic design turnaround?",
        answer: "Standard social and ad creative requests are delivered within 24–48 business hours under our monthly retainer plans.",
      },
      {
        question: "Do we receive editable source files?",
        answer: "Yes. Final deliverables include web-ready exports plus editable Figma, Illustrator, or Photoshop source files as agreed.",
      },
      {
        question: "Can you design specifically for high-ROAS Meta and TikTok ads?",
        answer: "Yes. Our designers work directly alongside our paid media buyers to iterate hooks, comparison layouts, and UGC-style frames based on CTR and CPA data.",
      },
    ],
  },
  {
    id: "branding",
    title: "Branding",
    seoTitle: "Brand Identity & Strategy Agency in Lahore",
    seoDescription:
      "Strategic branding agency services: brand positioning, logo design, color and typography systems, brand guidelines, and messaging for startups and scaling brands.",
    description:
      "Build a distinctive brand identity that resonates with your target audience and sets you apart from the competition.",
    overview:
      "Think Hawks develops cohesive brand identities from positioning and verbal messaging to logos, typography, color systems, and comprehensive brand guidelines. Whether launching a new e-commerce label or repositioning an established company, we build visual and verbal systems that earn immediate trust and stay consistent across web, social, and packaging.",
    idealFor:
      "New D2C brands, tech startups, and established businesses outgrowing an inconsistent or dated visual identity.",
    icon: "Sparkles",
    category: "Creative Services",
    color: "from-amber-500/10 to-amber-600/10",
    iconColor: "text-amber-600",
    benefits: [
      "Logo design",
      "Brand guidelines",
      "Color & typography system",
      "Brand strategy",
    ],
    deliverables: [
      { title: "Brand Positioning & Messaging", detail: "Target audience definition, value proposition, tone of voice, and competitive differentiation." },
      { title: "Logo Suite & Visual System", detail: "Primary, secondary, and icon marks plus responsive usage rules across dark and light surfaces." },
      { title: "Typography & Color Architecture", detail: "Accessible font pairings and color tokens ready for web, print, and social templates." },
      { title: "Brand Guidelines Book", detail: "A clear digital brand manual your internal team, freelancers, and printers can follow effortlessly." },
    ],
    faqs: [
      {
        question: "What is included in a complete Think Hawks branding package?",
        answer: "Brand discovery, positioning notes, primary and alternate logo marks, color palette, typography hierarchy, social templates, and a comprehensive PDF brand guidelines book.",
      },
      {
        question: "How many logo concepts and revisions do we get?",
        answer: "We present 2–3 distinct strategic directions rather than random sketches, followed by structured refinement rounds until the final system is locked.",
      },
      {
        question: "Can you rebrand an existing business without losing customer recognition?",
        answer: "Yes. We plan phased brand refreshes that modernize typography, clarity, and digital polish while preserving the equity your audience already recognizes.",
      },
    ],
  },
  {
    id: "google-ads",
    title: "Google Ads",
    seoTitle: "Google Ads Management Agency — Search, Shopping & PMax",
    seoDescription:
      "ROI-focused Google Ads agency in Lahore and globally. Search, Google Shopping, Performance Max, YouTube, and conversion tracking built to lower CPA and scale ROAS.",
    description:
      "Data-driven Google Ads campaigns that put your business in front of high-intent customers ready to convert.",
    overview:
      "Our Google Ads specialists structure and manage high-intent Search, Google Shopping, Performance Max, Display, and YouTube campaigns designed around verified conversions—not wasted broad-match clicks. From keyword intent segmentation and negative keyword pruning to landing page alignment and enhanced conversion tracking, every rupee or dollar of ad spend is accountable.",
    idealFor:
      "Service providers capturing active local/international demand and e-commerce stores scaling profitable Google Shopping revenue.",
    icon: "Target",
    category: "Paid Advertising",
    color: "from-red-500/10 to-red-600/10",
    iconColor: "text-red-600",
    benefits: [
      "Search & Display campaigns",
      "Shopping campaigns",
      "YouTube advertising",
      "Remarketing strategies",
    ],
    deliverables: [
      { title: "Account Audit & Keyword Architecture", detail: "High-intent campaign segmentation, match-type discipline, and negative keyword shields." },
      { title: "Google Merchant Center & Shopping Feeds", detail: "Clean product titles, GTIN/feed attributes, and structured Performance Max asset groups." },
      { title: "GA4 & Enhanced Conversion Tracking", detail: "Accurate tracking of phone calls, form leads, WhatsApp clicks, and purchase values." },
      { title: "Weekly Bid, Search-Term & Ad Copy Optimization", detail: "Ongoing RSA testing, Quality Score improvements, and transparent ROAS/CPA reporting." },
    ],
    faqs: [
      {
        question: "What monthly ad budget do I need for Google Ads?",
        answer: "We typically recommend at least $500–$1,000 USD/month in ad spend (paid directly to Google) so campaigns gather enough conversion data to optimize profitably.",
      },
      {
        question: "Do you set up conversion tracking and Google Tag Manager?",
        answer: "Yes. Clean conversion tracking across forms, calls, and e-commerce checkouts is mandatory before we scale any Google Ads spend.",
      },
      {
        question: "How quickly do Google Ads start generating leads or sales?",
        answer: "Search and Shopping campaigns begin generating qualified clicks within days of launch, with CPA and ROAS efficiency sharpening over the first 30–60 days.",
      },
    ],
  },
  {
    id: "facebook-ads",
    title: "Facebook Ads",
    seoTitle: "Facebook Ads Agency — Full-Funnel Meta Advertising",
    seoDescription:
      "Data-driven Facebook Ads management for lead generation and Shopify e-commerce. Creative testing, Meta Pixel + CAPI tracking, retargeting, and ROAS scaling.",
    description:
      "Precision-targeted Facebook advertising campaigns that reach your ideal customers and drive measurable results.",
    overview:
      "Think Hawks runs full-funnel Facebook (Meta) advertising built around disciplined creative testing, clean Pixel and Conversions API (CAPI) tracking, and structured TOF/MOF/BOF audience architecture. We pair thumb-stopping creative hooks with clear offers and retargeting sequences so your campaigns turn cold attention into profitable leads and orders.",
    idealFor:
      "E-commerce stores, clinics, real estate teams, education brands, and service businesses scaling predictable lead or order volume.",
    icon: "MousePointer",
    category: "Paid Advertising",
    color: "from-blue-600/10 to-blue-700/10",
    iconColor: "text-blue-700",
    benefits: [
      "Audience targeting",
      "Creative ad design",
      "Campaign optimization",
      "Performance reporting",
    ],
    deliverables: [
      { title: "Meta Business Manager, Pixel & CAPI Setup", detail: "Server-side and browser event tracking for accurate purchase and lead attribution." },
      { title: "Creative Testing Framework", detail: "Structured testing of hooks, formats, and angles to beat creative fatigue and lower CPA." },
      { title: "Full-Funnel Retargeting & Lookalikes", detail: "Dynamic product ads and segmented retargeting for cart abandoners and high-intent engagers." },
      { title: "Transparent Weekly/Monthly Reporting", detail: "Clear breakdowns of ROAS, cost per lead, thumbstop rate, and winning creatives." },
    ],
    faqs: [
      {
        question: "Do you create the ad images, videos, and copy for Facebook Ads?",
        answer: "Yes. Our creative and copy team produces ad graphics, carousel layouts, and UGC/video briefs alongside media buying.",
      },
      {
        question: "Can you run Facebook Lead Ads and WhatsApp click campaigns for Pakistani businesses?",
        answer: "Yes. We run conversion-optimized website, Instant Form, and Click-to-WhatsApp campaigns tailored to how Pakistani and international buyers prefer to inquire.",
      },
      {
        question: "How do you prevent ad spend waste when scaling budgets?",
        answer: "We validate winning creatives at controlled test budgets first, monitor frequency and marginal CPA closely, and scale winners incrementally.",
      },
    ],
  },
  {
    id: "instagram-ads",
    title: "Instagram Ads",
    seoTitle: "Instagram Ads Agency — Reels, Stories & Shopping Campaigns",
    seoDescription:
      "High-performing Instagram Ads management. Native Reels, Stories, and Carousel campaigns built for fashion, beauty, lifestyle, and local brands.",
    description:
      "Eye-catching Instagram ad campaigns that capture attention, spark interest, and drive traffic to your business.",
    overview:
      "Our Instagram Ads campaigns are built specifically for vertical mobile attention—combining native-feeling Reels, interactive Stories, and swipeable Carousels with Meta's conversion optimization. Whether driving D2C e-commerce checkouts or local profile inquiries, we pair sharp visual storytelling with disciplined audience and placement data.",
    idealFor:
      "Fashion, skincare, food, fitness, lifestyle, and visual D2C brands targeting mobile-first shoppers.",
    icon: "Image",
    category: "Paid Advertising",
    color: "from-fuchsia-500/10 to-fuchsia-600/10",
    iconColor: "text-fuchsia-600",
    benefits: [
      "Stories & Reels ads",
      "Carousel campaigns",
      "Influencer partnerships",
      "Visual content creation",
    ],
    deliverables: [
      { title: "Vertical-First Reels & Stories Production", detail: "9:16 mobile creatives paced to hook viewers in the first two seconds." },
      { title: "Catalog & Carousel Retargeting", detail: "Showcase collections and bestsellers dynamically to warm website visitors." },
      { title: "Creator & UGC Ad Amplification", detail: "Whitelisting creator content and UGC reviews to boost social proof and CTR." },
      { title: "Placement & Funnel Attribution", detail: "Isolating Stories, Reels, and Feed performance to concentrate budget on converting placements." },
    ],
    faqs: [
      {
        question: "What ad formats perform best on Instagram right now?",
        answer: "Native-style Reels (9:16 short video) and clean product Carousels with strong first-frame visual hooks consistently outperform static banner-style ads.",
      },
      {
        question: "Should I run Instagram Ads separately from Facebook Ads?",
        answer: "We test Meta Advantage+ placements alongside Instagram-dedicated Reels/Stories campaigns so budget flows automatically while creative fits each format natively.",
      },
      {
        question: "Can Instagram Ads drive direct orders on Shopify?",
        answer: "Yes. With Meta Pixel, Conversions API, and product catalog sync, Instagram Ads optimize directly for website purchases and track exact ROAS.",
      },
    ],
  },
  {
    id: "performance-marketing",
    title: "Performance Marketing",
    seoTitle: "Performance Marketing Agency — Multi-Channel Paid Growth",
    seoDescription:
      "ROI-focused performance marketing across Google, Meta, and TikTok. Attribution modeling, creative iteration, and CPA/ROAS optimization for measurable revenue.",
    description:
      "ROI-focused marketing strategies where you only pay for measurable results — clicks, leads, and conversions.",
    overview:
      "Think Hawks' performance marketing brings Google Ads, Meta Ads, TikTok Ads, landing pages, and conversion analytics into one unified growth loop. Every campaign is managed against unit-economics targets—Cost Per Acquisition (CPA), Return on Ad Spend (ROAS), and qualified pipeline—with weekly optimization cycles and zero vanity reporting.",
    idealFor:
      "Growth-stage e-commerce brands and funded startups managing multi-channel paid acquisition budgets.",
    icon: "TrendingUp",
    category: "Digital Marketing",
    color: "from-primary/10 to-green-600/10",
    iconColor: "text-green-600",
    benefits: [
      "Cost-per-acquisition focus",
      "Multi-channel campaigns",
      "Real-time optimization",
      "Transparent ROI reporting",
    ],
    deliverables: [
      { title: "Cross-Channel Budget Allocation", detail: "Balancing demand capture (Google Search/Shopping) with demand creation (Meta/TikTok)." },
      { title: "Server-Side & Multi-Touch Attribution", detail: "GA4, UTM hygiene, and platform CAPI setup to reconcile ad platform claims with real revenue." },
      { title: "Rapid Creative & Offer Sprints", detail: "Weekly creative testing matrices to keep acquisition costs predictable as spend grows." },
      { title: "Executive P&L & MER Dashboards", detail: "Tracking Marketing Efficiency Ratio (MER), CAC, LTV, and net contribution margin." },
    ],
    faqs: [
      {
        question: "How is performance marketing different from standard ad management?",
        answer: "Performance marketing looks beyond platform clicks to your full funnel—ad creatives, landing page conversion rate, average order value, and blended Marketing Efficiency Ratio.",
      },
      {
        question: "Which channels do you combine in a performance retainer?",
        answer: "Most clients combine Meta (Facebook + Instagram) with Google Search/Shopping or TikTok Ads, backed by Klaviyo email retention.",
      },
      {
        question: "How often do you review and adjust campaigns?",
        answer: "Media buyers monitor pacing and anomalies daily, run structured creative/bid optimizations weekly, and deliver full performance breakdowns every week or month.",
      },
    ],
  },
  {
    id: "lead-generation",
    title: "Lead Generation",
    seoTitle: "B2B & Service Lead Generation Agency",
    seoDescription:
      "Predictable lead generation systems combining targeted search and social ads, high-converting funnels, CRM routing, and email follow-up to fill your sales pipeline.",
    description:
      "Systematic lead generation strategies that fill your pipeline with qualified prospects ready to become customers.",
    overview:
      "We build end-to-end lead generation systems that combine intent-driven Google Search and LinkedIn/Meta campaigns with qualifying landing pages, lead magnets, and automated email/WhatsApp follow-up. Instead of flooding your sales team with unqualified contacts, we optimize for sales-qualified inquiries, booked calls, and lower cost per closed deal.",
    idealFor:
      "Consultancies, clinics, real estate agencies, SaaS companies, and B2B service providers seeking steady consultation bookings.",
    icon: "Users",
    category: "Digital Marketing",
    color: "from-teal-500/10 to-teal-600/10",
    iconColor: "text-teal-600",
    benefits: [
      "Lead magnet creation",
      "Email drip campaigns",
      "CRM integration",
      "Lead scoring & nurturing",
    ],
    deliverables: [
      { title: "Offer & Lead Magnet Architecture", detail: "Audits, calculators, consultations, or guides tailored to attract ready-to-buy prospects." },
      { title: "Targeted Acquisition Campaigns", detail: "Search, LinkedIn, and Meta lead campaigns filtered by geography, role, and intent." },
      { title: "Qualifying Forms & CRM Routing", detail: "Multi-step forms and instant notifications so your sales team responds within minutes." },
      { title: "Automated Follow-Up Sequences", detail: "Email and WhatsApp nurture flows that warm prospects who don't book on the first visit." },
    ],
    faqs: [
      {
        question: "How do you improve lead quality, not just lead volume?",
        answer: "We use high-intent search keywords, qualifying form questions (service, budget, timeline), and conversion feedback loops rather than broad cheap clicks.",
      },
      {
        question: "Can leads go directly into our CRM or WhatsApp?",
        answer: "Yes. We connect landing page forms and Meta Instant Forms directly to HubSpot, Pipedrive, Google Sheets, email, or WhatsApp workflows.",
      },
      {
        question: "Do you work with both B2B and local B2C service leads?",
        answer: "Yes. We generate leads for international B2B firms as well as local clinics, real estate, and education providers in Pakistan.",
      },
    ],
  },
  {
    id: "conversion-optimization",
    title: "Conversion Optimization",
    seoTitle: "Conversion Rate Optimization (CRO) Agency",
    seoDescription:
      "Turn more existing website traffic into leads and sales with UX audits, funnel diagnostics, A/B testing, checkout optimization, and speed improvements.",
    description:
      "Turn more of your existing traffic into customers through data-driven CRO strategies and systematic testing.",
    overview:
      "Conversion Rate Optimization (CRO) helps you extract more revenue and leads from the traffic you already pay for. Think Hawks audits analytics drop-offs, session behavior, page speed, copy clarity, and checkout/form friction—then ships prioritized UI, offer, and A/B test improvements that lift conversion rates and average order value.",
    idealFor:
      "Shopify stores and lead-gen websites receiving steady traffic where conversion rates or checkout completion lag behind benchmarks.",
    icon: "BarChart3",
    category: "Digital Marketing",
    color: "from-sky-500/10 to-sky-600/10",
    iconColor: "text-sky-600",
    benefits: [
      "Website audit & analysis",
      "A/B split testing",
      "UX improvements",
      "Funnel optimization",
    ],
    deliverables: [
      { title: "Funnel & Heatmap Diagnostics", detail: "Pinpointing exact drop-off steps across landing pages, product pages, carts, and checkout." },
      { title: "Prioritized CRO Roadmap", detail: "ICE-scored fixes targeting high-traffic, high-impact friction points first." },
      { title: "Offer, Trust & Copy Enhancements", detail: "Clearer headlines, proof placement, guarantees, and cart/upsell nudges." },
      { title: "A/B Experimentation & Speed Fixes", detail: "Controlled split tests and Core Web Vitals cleanup to validate real conversion lifts." },
    ],
    faqs: [
      {
        question: "When should a business invest in CRO?",
        answer: "As soon as you have consistent traffic (from SEO or paid ads) and want to increase sales or leads without raising your ad budget.",
      },
      {
        question: "What parts of an e-commerce store usually yield the biggest CRO wins?",
        answer: "Above-the-fold product clarity, mobile sticky add-to-cart, shipping/COD transparency, trust badges, cart drawers, and faster mobile page speed.",
      },
      {
        question: "Do you implement the changes directly or only send a report?",
        answer: "We both diagnose and implement—updating your Next.js, WordPress, or Shopify storefront directly and measuring the before/after impact.",
      },
    ],
  },
  {
    id: "ecommerce-growth",
    title: "E-commerce Growth Solutions",
    seoTitle: "Shopify & E-commerce Growth Agency in Pakistan",
    seoDescription:
      "End-to-end Shopify store development, JazzCash/EasyPaisa & Stripe integration, complete store management, and Meta/TikTok/Google ads that scale e-commerce revenue.",
    description:
      "End-to-end e-commerce solutions — from Shopify store development and product research to marketplace strategy, payment integrations, and multi-channel performance marketing that scales revenue.",
    overview:
      "Think Hawks E-commerce Growth Solutions gives brands a single partner for building, operating, and scaling profitable online stores. From custom Shopify development and local Pakistani gateways (JazzCash, EasyPaisa, HBL Pay) or Stripe/PayPal to product research, daily order operations, and 6.8x average ROAS performance ads, we run every layer of e-commerce growth.",
    idealFor:
      "Pakistani retail brands launching online, D2C founders scaling Shopify revenue, and cross-border sellers expanding to the UK, US, UAE, and Canada.",
    icon: "ShoppingBag",
    category: "E-commerce",
    color: "from-emerald-500/10 to-teal-600/10",
    iconColor: "text-emerald-600",
    benefits: [
      "Complete Store Management",
      "Store Development & Customization",
      "Product Research & Listing Optimization",
      "Inventory Management",
      "Order Management",
      "Customer Support Management",
      "Local Payment Gateway Integration (JazzCash, EasyPaisa, HBL)",
      "International Payment Gateway Integration (Stripe, PayPal)",
      "E-commerce SEO",
      "Conversion Rate Optimization",
      "Sales Funnel Optimization",
      "Analytics & Reporting",
      "Marketplace Strategy (Daraz, Amazon, eBay)",
      "Store Maintenance & Updates",
    ],
    deliverables: [
      { title: "Conversion-Ready Shopify Store Build", detail: "Fast mobile-first themes, product SEO, COD & local courier integrations (TCS, Leopards, PostEx), plus Stripe/PayPal for international markets." },
      { title: "Product Research & Catalog Optimization", detail: "Margin validation, persuasive descriptions, variant setup, and search-optimized collection architecture." },
      { title: "Full-Funnel E-commerce Acquisition", detail: "Meta Ads, TikTok Ads, Google Shopping/PMax, and Klaviyo email/SMS retention flows." },
      { title: "Dedicated Store Operations", detail: "Inventory updates, order fulfillment, customer chat/WhatsApp support, and monthly P&L reporting." },
    ],
    faqs: [
      {
        question: "How much does Shopify store development cost in Pakistan?",
        answer: "Basic Shopify store packages start from PKR 80,000 (up to 50 products) and scale based on custom design, integrations, and ongoing store management retainers.",
      },
      {
        question: "Can you integrate JazzCash, EasyPaisa, and international gateways?",
        answer: "Yes. We configure JazzCash, EasyPaisa, HBL Pay, 2Checkout, and Cash-on-Delivery workflows for Pakistan, plus Stripe, PayPal, and Shopify Markets for international sales.",
      },
      {
        question: "Do you have verified proof of client store performance?",
        answer: "Yes—our portfolio showcases unedited Shopify dashboard results from Trendz Trove, including Rs 692,413 across 152 orders in an 11-day window.",
      },
    ],
  },
  {
    id: "marketplace-management",
    title: "Marketplace Management",
    seoTitle: "Amazon, eBay & Etsy Marketplace Management Agency",
    seoDescription:
      "Complete Amazon Seller Central, eBay, and Etsy store creation and management. Account setup, SEO product listings, FBA logistics, sponsored ads, and daily operations.",
    description:
      "Complete Amazon, eBay, and Etsy store creation and management — account setup, product listings, listing optimization, order handling, customer support, and ongoing growth, all handled by one team.",
    overview:
      "Our Marketplace Management team builds and operates Amazon, eBay, and Etsy seller accounts end to end. From compliant Seller Central and shop setup, keyword-driven product listings, and A+ Content to daily account health monitoring, order handling, customer support, and Sponsored Ads, one dedicated team manages every step under transparent monthly reporting.",
    idealFor:
      "Manufacturers, exporters, handmade/custom creators, and e-commerce brands selling on Amazon, eBay, Etsy, or Daraz alongside Shopify.",
    icon: "Store",
    category: "E-commerce",
    color: "from-amber-500/10 to-orange-600/10",
    iconColor: "text-amber-600",
    benefits: [
      "Amazon Store Creation & Management",
      "eBay Store Creation & Management",
      "Etsy Store Creation & Management",
      "Seller Account Setup & Verification",
      "Product Listing Creation & Cataloguing",
      "Listing Optimization & Marketplace SEO",
      "Account Health & Policy Compliance",
      "Inventory & Pricing Management",
      "Order Handling & Courier Coordination",
      "Returns, Refunds & Dispute Resolution",
      "Customer Support & Review Management",
      "Marketplace Advertising (Sponsored Ads, Etsy Ads)",
      "Ongoing Growth & Monthly Reporting",
    ],
    deliverables: [
      { title: "Account Setup & Compliance Verification", detail: "Clean store registration, policies, shipping templates, and category approvals across Amazon, eBay, and Etsy." },
      { title: "Marketplace SEO & A+ Listings", detail: "Search-term-backed titles, bullet points, backend attributes, tags, and A+ Content built to rank and win the Buy Box." },
      { title: "Daily Operations & Buyer Support", detail: "Inventory sync, order dispatching, returns/disputes, and prompt customer replies protecting seller ratings." },
      { title: "Sponsored Ads & Multi-Channel Growth", detail: "Amazon Sponsored Products/Brands, Etsy Ads, and cross-channel reporting alongside your Shopify store." },
    ],
    faqs: [
      {
        question: "Can you manage Amazon, eBay, and Etsy accounts together from Pakistan?",
        answer: "Yes. We help local and overseas sellers manage multi-channel marketplace accounts with unified inventory, pricing, and monthly revenue reporting.",
      },
      {
        question: "Which marketplace is best to start with?",
        answer: "Amazon works best for products with proven search demand and FBA margins; eBay is the fastest low-capital entry to international buyers; Etsy wins for handmade, custom, vintage, and digital goods.",
      },
      {
        question: "Do you handle marketplace SEO and Sponsored Ads as well as customer support?",
        answer: "Yes. Our one-team process includes account setup, listing SEO, daily account health, order handling, buyer support, and marketplace advertising.",
      },
    ],
  },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────

export const testimonials = [
  {
    id: 1,
    name: "Ahmed Raza Khan",
    role: "CEO",
    company: "TechPulse Solutions",
    avatar: "AK",
    rating: 5,
    text: "Think Hawks completely transformed our digital presence. Our organic traffic grew by 340% in just 6 months, and we're now ranking on the first page for all our key search terms. Absolutely outstanding results!",
    country: "Pakistan",
    industry: "Technology",
  },
  {
    id: 2,
    name: "Sarah Mitchell",
    role: "Marketing Director",
    company: "Bloom Retail Co.",
    avatar: "SM",
    rating: 5,
    text: "The team at Think Hawks delivered exceptional ROI on our Facebook and Instagram campaigns. Our cost per lead dropped by 60% while conversions tripled. They genuinely care about results, not just activity.",
    country: "United Kingdom",
    industry: "E-commerce",
  },
  {
    id: 3,
    name: "Usman Farooq",
    role: "Founder",
    company: "Apex Consultants",
    avatar: "UF",
    rating: 5,
    text: "From brand identity to website development and SEO, Think Hawks handled everything with incredible professionalism. Our new website launched perfectly and started generating leads within the first week.",
    country: "Pakistan",
    industry: "Consulting",
  },
  {
    id: 4,
    name: "Jennifer Lee",
    role: "E-commerce Manager",
    company: "StyleBox International",
    avatar: "JL",
    rating: 5,
    text: "We hired Think Hawks for Google Ads management and the results have been phenomenal. Our ROAS jumped from 2.1x to 8.4x in 90 days. Their data-driven approach and transparent reporting set them apart.",
    country: "Canada",
    industry: "Fashion",
  },
  {
    id: 5,
    name: "Muhammad Ali",
    role: "Director",
    company: "PrimeCare Clinics",
    avatar: "MA",
    rating: 5,
    text: "Think Hawks helped us build a solid local SEO presence that now dominates search results in our city. New patient inquiries have increased by 200%. Their understanding of our industry was impressive from day one.",
    country: "Pakistan",
    industry: "Healthcare",
  },
  {
    id: 6,
    name: "David Thompson",
    role: "Startup Founder",
    company: "GreenTech Ventures",
    avatar: "DT",
    rating: 5,
    text: "As a startup, we needed a marketing partner who understood our growth goals and budget constraints. Think Hawks delivered a comprehensive digital strategy that helped us acquire our first 1,000 customers. Truly a game-changer.",
    country: "Australia",
    industry: "Technology",
  },
  {
    id: 7,
    name: "Hira Baig",
    role: "Store Owner",
    company: "GlowLux Beauty",
    avatar: "HB",
    rating: 5,
    text: "I had zero e-commerce experience when I approached Think Hawks. They built my Shopify store, handled product listings, integrated JazzCash, and ran Meta Ads that brought in PKR 1.2M in the first quarter. I couldn't have done this without them.",
    country: "Pakistan",
    industry: "Beauty & Skincare",
  },
  {
    id: 8,
    name: "Omar Siddiqui",
    role: "CEO",
    company: "SwiftCart PK",
    avatar: "OS",
    rating: 5,
    text: "Think Hawks Academy was a revelation. The Shopify & E-commerce Mastery Program is the most practical course I have ever taken. Within 3 months of graduating, my store crossed Rs. 500K/month. The mentorship alone was worth every rupee.",
    country: "Pakistan",
    industry: "E-commerce",
  },
];

// ─── Portfolio ────────────────────────────────────────────────────────────────
// Real, verifiable client work only. Each case study's `proof` images are
// actual screenshots — no invented metrics, no fabricated clients.
// To add a new case study: drop assets in public/results/<slug>/ and add
// an entry below with the real numbers those assets show.

export type ProofImage = {
  src: string;
  w: number;
  h: number;
  stat: string;
  label: string;
  note: string;
};

export type CaseStudy = {
  id: number;
  slug: string;
  title: string;
  client: string;
  category: string;
  description: string;
  whatWeDid: string;
  results: string[];
  proof: ProofImage[];
  tags: string[];
};

export const portfolioItems: CaseStudy[] = [
  {
    id: 1,
    slug: "trendz-trove",
    title: "Trendz Trove: Real Shopify Sales, Straight From the Dashboard",
    client: "Trendz Trove",
    category: "E-commerce",
    description:
      "A Shopify store we built and manage end-to-end — store setup, product listings, order operations, and ongoing growth. The numbers below are unedited screenshots from the client's own Shopify dashboard.",
    whatWeDid:
      "Store development and management, order and inventory operations, and day-to-day performance monitoring — the same Complete Store Management service we run for other e-commerce clients.",
    results: [
      "Rs 426,709 in sales across 125 orders in an 8-day window (Jul 17–24)",
      "Rs 259,182 in a single day (47 orders) — a 933% jump day-over-day",
      "Rs 234,369 in sales from 44 orders in one day",
      "Same-day pace up 65% versus the day before on another tracked day",
    ],
    proof: [
      { src: "/results/trendz-trove/weekly-sales.jpg", w: 950, h: 1065, stat: "Rs 426,709", label: "8-day window", note: "125 orders · Jul 17–24" },
      { src: "/results/trendz-trove/yesterday-growth.jpg", w: 1000, h: 759, stat: "Rs 259,182", label: "Full-day sales", note: "47 orders · +933% day over day" },
      { src: "/results/trendz-trove/daily-sales.jpg", w: 1000, h: 745, stat: "Rs 234,369", label: "Single-day sales", note: "44 orders in one day" },
      { src: "/results/trendz-trove/today-vs-yesterday.jpg", w: 1242, h: 1245, stat: "Rs 93,231", label: "Same-day pace", note: "+65% vs the day before" },
    ],
    tags: ["Shopify", "Store Management", "E-commerce"],
  },
];

// ─── Website Showcase Carousel ─────────────────────────────────────────────────
// Homepage carousel of real websites we've built. To add one: drop screenshots
// in public/websites/<slug>/ and list them under `images` — one image for a
// single-page site, several for a multi-screen app (they auto-cycle while
// that card is active). Entries with no images render as an open placeholder
// slot so the carousel never shows a broken image.

export type WebsiteScreen = { src: string; w: number; h: number };

export type WebsiteShowcaseItem = {
  id: number;
  name: string;
  category: string;
  images: WebsiteScreen[];
};

export const websiteShowcase: WebsiteShowcaseItem[] = [
  {
    id: 1,
    name: "Tradeido",
    category: "Web Development",
    images: [{ src: "/websites/tradeido/home.jpg", w: 1400, h: 9271 }],
  },
  {
    id: 3,
    name: "Ember & Oak",
    category: "Landing Page",
    images: [{ src: "/websites/ember-oak/home.jpg", w: 1400, h: 6809 }],
  },
  {
    id: 4,
    name: "FlowStack",
    category: "Web Development",
    images: [{ src: "/websites/flowstack/home.jpg", w: 1400, h: 3270 }],
  },
  {
    id: 5,
    name: "GlowLab Skincare",
    category: "Landing Page",
    images: [{ src: "/websites/glowlab-skincare/home.jpg", w: 1400, h: 4759 }],
  },
  {
    id: 6,
    name: "Nestly",
    category: "E-commerce",
    images: [{ src: "/websites/nestly/home.jpg", w: 1400, h: 5498 }],
  },
  {
    id: 7,
    name: "Pulse",
    category: "Landing Page",
    images: [{ src: "/websites/pulse/home.jpg", w: 1400, h: 6277 }],
  },
  {
    id: 8,
    name: "MentalMate",
    category: "Web App",
    images: [{ src: "/websites/mental-mate/home.jpg", w: 1400, h: 2013 }],
  },
];

// ─── Pricing ──────────────────────────────────────────────────────────────────

export const pricingPlans = [
  {
    name: "Starter",
    tagline: "Perfect for small businesses getting started",
    price: { monthly: 499, yearly: 399 },
    features: [
      "Social Media Management (2 platforms)",
      "10 Posts per month",
      "Basic SEO Audit",
      "Monthly Performance Report",
      "Email Support",
      "Google My Business Setup",
      "1 Graphic Design Request/week",
    ],
    excluded: [
      "Paid Advertising Management",
      "Website Development",
      "Content Marketing",
    ],
    cta: "Get Started",
    highlighted: false,
    badge: null,
  },
  {
    name: "Growth",
    tagline: "Our most popular plan for growing businesses",
    price: { monthly: 1499, yearly: 1199 },
    features: [
      "Social Media Management (4 platforms)",
      "30 Posts per month",
      "Full SEO Campaign",
      "Google Ads Management (up to $2k budget)",
      "Facebook & Instagram Ads",
      "Monthly Strategy Call",
      "Landing Page Design",
      "Weekly Performance Reports",
      "Priority Support",
      "Content Marketing (4 articles/month)",
      "Email Marketing Setup",
    ],
    excluded: ["Custom Website Development"],
    cta: "Start Growing",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Enterprise",
    tagline: "Full-service solution for ambitious brands",
    price: { monthly: null, yearly: null },
    features: [
      "Everything in Growth",
      "Custom Website Development",
      "Unlimited Ad Budget Management",
      "Dedicated Account Manager",
      "Weekly Strategy Calls",
      "Advanced Analytics & Reporting",
      "CRO & A/B Testing",
      "Lead Generation System",
      "Branding & Identity Package",
      "Video & Reel Production",
      "24/7 Priority Support",
      "Quarterly Business Review",
    ],
    excluded: [],
    cta: "Contact Us",
    highlighted: false,
    badge: "Custom",
  },
];

// ─── FAQs ─────────────────────────────────────────────────────────────────────

export const faqs = [
  {
    question: "How long does it take to see results from digital marketing?",
    answer:
      "Results vary depending on the service. Paid advertising (Google Ads, Facebook Ads) can show results within days. SEO typically takes 3–6 months to show significant organic growth. Social media marketing usually shows measurable engagement improvements within 30–60 days. We provide realistic timelines during our initial consultation.",
  },
  {
    question: "Do you work with businesses outside of Pakistan?",
    answer:
      "Absolutely! We serve clients globally, including businesses in the UK, USA, Canada, Australia, and the Middle East. Our team is experienced in multi-market digital marketing and can adapt strategies for any target geography and audience.",
  },
  {
    question: "What is your minimum project budget for paid advertising?",
    answer:
      "We recommend a minimum monthly ad spend of $500–$1,000 USD for paid advertising campaigns to generate meaningful data and results. Our management fee is separate from your ad budget. We work transparently and help you get the best possible return on every dollar spent.",
  },
  {
    question: "Do you provide reports and analytics?",
    answer:
      "Yes, every client receives detailed performance reports. Depending on your plan, you'll receive weekly or monthly reports covering key metrics, campaign performance, SEO rankings, traffic data, lead generation statistics, and ROI analysis. We believe in full transparency.",
  },
  {
    question: "Can I customize a package to fit my specific needs?",
    answer:
      "Absolutely! Our Enterprise plan is fully customizable, and we can also mix services from any tier to create a bespoke package. Contact us for a free consultation and we'll design a strategy perfectly matched to your goals and budget.",
  },
  {
    question: "Do you offer website development along with marketing?",
    answer:
      "Yes! We offer end-to-end digital solutions including custom website development, WordPress development, Shopify store development, and landing page design — all built to be marketing-ready with fast speeds, SEO optimization, and conversion-focused design.",
  },
  {
    question: "How do you measure ROI for marketing campaigns?",
    answer:
      "We set clear KPIs at the start of every engagement and track them rigorously. Depending on your goals, we measure ROI through conversion tracking, cost-per-acquisition, revenue attributed to campaigns, organic traffic growth, lead volume, and more. Everything is tied back to business outcomes.",
  },
  {
    question: "What makes Think Hawks different from other agencies?",
    answer:
      "We combine strategic thinking with creative execution and data-driven optimization — all under one roof. We don't believe in vanity metrics. Our focus is always on measurable business outcomes: more leads, more sales, more growth. We also maintain full transparency and build long-term partnerships with our clients.",
  },
  {
    question: "Do you build and manage Shopify stores?",
    answer:
      "Yes! Our E-commerce Growth Solutions service covers the full Shopify lifecycle — from store design and development, product research, listing optimization, and payment gateway integration (local and international), to ongoing store management, SEO, and performance marketing to grow your revenue.",
  },
  {
    question: "What payment gateways do you integrate for Pakistani e-commerce stores?",
    answer:
      "We integrate all major local gateways including JazzCash, EasyPaisa, HBL Pay, and 1LINK. For international stores or cross-border e-commerce, we integrate Stripe, PayPal, and 2Checkout. We handle the full technical integration and testing so your store goes live without payment issues.",
  },
];

// ─── Stats ────────────────────────────────────────────────────────────────────

export const stats = [
  { value: 50, suffix: "+", label: "Happy Clients", icon: "Users" },
  { value: 25, suffix: "+", label: "Projects Completed", icon: "CheckCircle" },
  { value: 2, suffix: "+", label: "Years Experience", icon: "Award" },
  { value: 97, suffix: "%", label: "Client Retention", icon: "TrendingUp" },
];

// ─── Industries ───────────────────────────────────────────────────────────────

export const industries = [
  { name: "E-commerce", icon: "ShoppingBag", color: "from-blue-500 to-blue-600" },
  { name: "Healthcare", icon: "Heart", color: "from-red-400 to-red-500" },
  { name: "Real Estate", icon: "Building2", color: "from-amber-500 to-amber-600" },
  { name: "Technology", icon: "Cpu", color: "from-slate-500 to-slate-600" },
  { name: "Education", icon: "GraduationCap", color: "from-cyan-500 to-cyan-600" },
  { name: "Finance", icon: "DollarSign", color: "from-green-500 to-green-600" },
  { name: "Fashion", icon: "Scissors", color: "from-pink-500 to-pink-600" },
  { name: "Food & Restaurant", icon: "Utensils", color: "from-orange-500 to-orange-600" },
  { name: "Travel", icon: "Plane", color: "from-sky-500 to-sky-600" },
  { name: "Fitness", icon: "Dumbbell", color: "from-emerald-500 to-emerald-600" },
  { name: "Professional Services", icon: "Briefcase", color: "from-slate-500 to-slate-600" },
  { name: "Non-Profit", icon: "HandHeart", color: "from-rose-500 to-rose-600" },
];

// ─── Why Us ───────────────────────────────────────────────────────────────────

export const whyUsReasons = [
  {
    icon: "Award",
    title: "Experienced Team",
    description:
      "Our senior team brings 2+ years of digital marketing expertise across diverse industries and markets.",
  },
  {
    icon: "DollarSign",
    title: "Affordable Pricing",
    description:
      "Premium services at competitive rates. We maximize your marketing budget for the best possible ROI.",
  },
  {
    icon: "Zap",
    title: "Fast Delivery",
    description:
      "We move quickly without cutting corners. Campaigns go live fast, and results come faster than you expect.",
  },
  {
    icon: "MessageSquare",
    title: "Transparent Communication",
    description:
      "No jargon, no hidden fees, no surprises. You always know what we're doing and why.",
  },
  {
    icon: "TrendingUp",
    title: "ROI Focused",
    description:
      "Every strategy, every decision, every action is measured against its contribution to your bottom line.",
  },
  {
    icon: "Handshake",
    title: "Long-Term Partnerships",
    description:
      "We don't just execute campaigns — we become invested partners in your growth journey.",
  },
  {
    icon: "BarChart3",
    title: "Data-Driven Decisions",
    description:
      "Analytics and insights guide everything we do. We test, measure, learn, and optimize continuously.",
  },
  {
    icon: "Settings",
    title: "Custom Strategies",
    description:
      "No cookie-cutter solutions. Every strategy is crafted specifically for your business, goals, and audience.",
  },
];

// ─── Work Steps ───────────────────────────────────────────────────────────────

export const workSteps = [
  {
    step: "01",
    title: "Discovery & Strategy",
    description:
      "We start with a deep dive into your business, goals, audience, and competition. This research forms the foundation of a customized strategy built specifically for you.",
    icon: "Search",
  },
  {
    step: "02",
    title: "Planning & Proposal",
    description:
      "Our team crafts a detailed action plan with clear timelines, deliverables, KPIs, and expected outcomes — so you know exactly what to expect before we start.",
    icon: "FileText",
  },
  {
    step: "03",
    title: "Execution & Launch",
    description:
      "We get to work! Campaigns are launched, content is created, pages are built, and strategies are put into motion with meticulous attention to detail.",
    icon: "Rocket",
  },
  {
    step: "04",
    title: "Optimize & Scale",
    description:
      "We monitor performance continuously, analyze data, and optimize every element to improve results — then scale what's working to maximize your growth.",
    icon: "TrendingUp",
  },
];

// ─── Blog Posts ───────────────────────────────────────────────────────────────

export const blogPosts = [
  {
    id: 1,
    title: "Technical SEO & AI Search Strategies That Win Rankings in 2026",
    excerpt:
      "How to earn rankings in Google Search and citations in AI Overviews, ChatGPT, and Perplexity—covering crawlability, Core Web Vitals, schema markup, and topical authority.",
    keyTakeaway:
      "Search visibility in 2026 requires fast server-rendered HTML, clean canonicals and sitemaps, structured JSON-LD entities, and people-first topic clusters with direct 40–60 word answer blocks—serving both classic Google rankings and generative AI retrieval.",
    category: "SEO",
    author: "Sana Malik",
    authorRole: "Head of SEO & Content",
    date: "January 15, 2025",
    publishedIso: "2025-01-15",
    modifiedDate: "December 8, 2026",
    modifiedIso: "2026-12-08",
    readTime: "6 min read",
    slug: "seo-strategies-2025",
    relatedServiceSlug: "seo",
    featured: true,
  },
  {
    id: 2,
    title: "How to Build a High-Converting Meta (Facebook & Instagram) Ad Funnel",
    excerpt:
      "A practical TOFU, MOFU, and BOFU Meta Ads blueprint—creative testing matrices, Pixel + Conversions API tracking, and retargeting budgets that convert cold traffic.",
    keyTakeaway:
      "Profitable Meta Ad funnels separate cold prospecting (TOFU), social-proof consideration (MOFU), and high-intent retargeting (BOFU) backed by Conversions API tracking and weekly creative hook testing rather than asking strangers to buy on the first impression.",
    category: "Paid Ads",
    author: "Zain Ul Abideen",
    authorRole: "Paid Ads Manager",
    date: "January 10, 2025",
    publishedIso: "2025-01-10",
    modifiedDate: "December 8, 2026",
    modifiedIso: "2026-12-08",
    readTime: "6 min read",
    slug: "facebook-ad-funnel-guide",
    relatedServiceSlug: "facebook-ads",
    featured: false,
  },
  {
    id: 3,
    title: "Why Your Website Is Losing Conversions (And Exact CRO Fixes)",
    excerpt:
      "The five conversion bottlenecks costing businesses qualified leads and checkouts—plus practical Core Web Vitals, above-the-fold clarity, and trust fixes.",
    keyTakeaway:
      "Most conversion leaks stem from slow mobile LCP, unclear above-the-fold offers, generic CTAs, and missing proof near forms. Fixing speed, headline specificity, and checkout friction lifts lead volume without spending more on ads.",
    category: "Web Development",
    author: "Bilal Ahmed",
    authorRole: "Lead Web Developer",
    date: "January 5, 2025",
    publishedIso: "2025-01-05",
    modifiedDate: "December 8, 2026",
    modifiedIso: "2026-12-08",
    readTime: "5 min read",
    slug: "website-conversion-optimization",
    relatedServiceSlug: "conversion-optimization",
    featured: false,
  },
  {
    id: 4,
    title: "Social Media Marketing Playbook for Growing Businesses",
    excerpt:
      "How to pick the right 1–2 social platforms, batch Reels and carousels consistently, manage DMs, and track business metrics beyond follower counts.",
    keyTakeaway:
      "Small and mid-sized businesses win on social media by committing to 1–2 buyer-relevant platforms, batching educational and proof-driven Reels weekly, and measuring saves, shares, WhatsApp clicks, and qualified inquiries instead of vanity likes.",
    category: "Social Media",
    author: "Asim Hafeez",
    authorRole: "CEO & Founder",
    date: "December 28, 2024",
    publishedIso: "2024-12-28",
    modifiedDate: "December 8, 2026",
    modifiedIso: "2026-12-08",
    readTime: "5 min read",
    slug: "social-media-guide-small-business",
    relatedServiceSlug: "social-media-marketing",
    featured: false,
  },
  {
    id: 5,
    title: "Google Ads vs Meta Ads: Where Should You Invest Your Budget?",
    excerpt:
      "An objective comparison of Google Search & Shopping vs Facebook & Instagram Ads—costs, buyer intent, creative needs, and how to combine both channels.",
    keyTakeaway:
      "Google Ads captures existing high-intent search demand (ideal for urgent services and Shopping), while Meta Ads creates demand visually (ideal for D2C e-commerce and lifestyle offers). Combining search capture with social retargeting outperforms either channel alone.",
    category: "Paid Ads",
    author: "Zain Ul Abideen",
    authorRole: "Paid Ads Manager",
    date: "December 20, 2024",
    publishedIso: "2024-12-20",
    modifiedDate: "December 8, 2026",
    modifiedIso: "2026-12-08",
    readTime: "5 min read",
    slug: "google-ads-vs-facebook-ads-2025",
    relatedServiceSlug: "google-ads",
    featured: false,
  },
  {
    id: 6,
    title: "Content Marketing ROI: How to Measure Pipeline, Not Vanity Views",
    excerpt:
      "Learn which content marketing KPIs predict real revenue—assisted conversions, commercial keyword rankings, lead velocity, and simple CRM attribution.",
    keyTakeaway:
      "Measuring content marketing solely by pageviews hides real ROI. Track commercial-intent keyword movement, newsletter-to-consultation conversion rates, assisted conversions in GA4, and cost per content-sourced lead over 90–180 days.",
    category: "Content Marketing",
    author: "Sana Malik",
    authorRole: "Head of SEO & Content",
    date: "December 15, 2024",
    publishedIso: "2024-12-15",
    modifiedDate: "December 8, 2026",
    modifiedIso: "2026-12-08",
    readTime: "5 min read",
    slug: "content-marketing-roi-guide",
    relatedServiceSlug: "content-marketing",
    featured: false,
  },
  {
    id: 7,
    title: "How to Start a Shopify Store in Pakistan: Complete Setup & Growth Guide",
    excerpt:
      "Step-by-step blueprint for launching a profitable Shopify store from Pakistan—product validation, JazzCash/EasyPaisa & COD setup, couriers, and Meta/TikTok ads.",
    keyTakeaway:
      "Pakistani founders can launch a high-converting Shopify store in 2–5 weeks by validating unit margins first, integrating JazzCash/EasyPaisa and COD courier workflows (TCS, Leopards, PostEx), and driving early sales via structured Meta and TikTok testing.",
    category: "E-commerce",
    author: "Aisha Khan",
    authorRole: "E-commerce Strategist",
    date: "February 1, 2025",
    publishedIso: "2025-02-01",
    modifiedDate: "December 8, 2026",
    modifiedIso: "2026-12-08",
    readTime: "7 min read",
    slug: "shopify-store-pakistan-guide",
    relatedServiceSlug: "ecommerce-growth",
    featured: false,
  },
  {
    id: 8,
    title: "Shopify vs WooCommerce vs Daraz: Best E-commerce Platform for Pakistan",
    excerpt:
      "A practical comparison of Shopify, WooCommerce, and Daraz for Pakistani sellers—startup cost, brand ownership, fees, logistics, and dual-channel scaling.",
    keyTakeaway:
      "Shopify gives Pakistani brands the fastest launch and cleanest checkout; WooCommerce maximizes customization for WordPress teams; Daraz delivers built-in buyer volume with lower margins. Winning sellers pair marketplace reach with an owned Shopify storefront.",
    category: "E-commerce",
    author: "Aisha Khan",
    authorRole: "E-commerce Strategist",
    date: "January 25, 2025",
    publishedIso: "2025-01-25",
    modifiedDate: "December 8, 2026",
    modifiedIso: "2026-12-08",
    readTime: "6 min read",
    slug: "shopify-vs-woocommerce-vs-daraz-pakistan",
    relatedServiceSlug: "ecommerce-growth",
    featured: false,
  },
];

// ─── Navigation ───────────────────────────────────────────────────────────────

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    megaMenu: true,
    categories: [
      {
        name: "Digital Marketing",
        items: [
          { label: "Social Media Marketing", href: "/services/social-media-marketing" },
          { label: "SEO", href: "/services/seo" },
          { label: "Content Marketing", href: "/services/content-marketing" },
          { label: "Performance Marketing", href: "/services/performance-marketing" },
          { label: "Lead Generation", href: "/services/lead-generation" },
          { label: "Conversion Optimization", href: "/services/conversion-optimization" },
        ],
      },
      {
        name: "E-commerce",
        items: [
          { label: "E-commerce Growth Solutions", href: "/services/ecommerce-growth" },
          { label: "E-commerce Landing Page", href: "/ecommerce" },
          { label: "Shopify Development", href: "/ecommerce#development" },
          { label: "Marketplace Management", href: "/services/marketplace-management" },
          { label: "Amazon, eBay & Etsy", href: "/ecommerce#marketplaces" },
          { label: "Store Management", href: "/ecommerce#management" },
          { label: "Think Hawks Academy", href: "/academy" },
        ],
      },
      {
        name: "Paid Advertising",
        items: [
          { label: "Google Ads", href: "/services/google-ads" },
          { label: "Facebook Ads", href: "/services/facebook-ads" },
          { label: "Instagram Ads", href: "/services/instagram-ads" },
        ],
      },
      {
        name: "Web & Creative",
        items: [
          { label: "Website Development", href: "/services/website-development" },
          { label: "WordPress Development", href: "/services/wordpress-development" },
          { label: "Landing Page Design", href: "/services/landing-page-design" },
          { label: "Graphic Design", href: "/services/graphic-design" },
          { label: "Branding", href: "/services/branding" },
        ],
      },
    ],
  },
  { label: "E-commerce", href: "/ecommerce" },
  { label: "Academy", href: "/academy" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

// ─── Team ─────────────────────────────────────────────────────────────────────

export const teamMembers = [
  {
    name: "Asim Hafeez",
    role: "CEO & Founder",
    bio: "Visionary behind Think Hawks with 7+ years of experience in digital marketing strategy, paid media, and e-commerce growth across Pakistan and international markets.",
    avatar: "AH",
    linkedin: "#",
    specialties: ["Growth Strategy", "Paid Media", "E-commerce"],
  },
  {
    name: "Sana Malik",
    role: "Head of SEO & Content",
    bio: "SEO specialist with deep expertise in technical SEO, content strategy, and authority building. Has ranked hundreds of keywords across competitive Pakistani and international markets.",
    avatar: "SM",
    linkedin: "#",
    specialties: ["Technical SEO", "Content Strategy", "Link Building"],
  },
  {
    name: "Bilal Ahmed",
    role: "Lead Web Developer",
    bio: "Full-stack developer specializing in high-performance Next.js and Shopify development. Builds websites that are fast, conversion-focused, and SEO-ready from day one.",
    avatar: "BA",
    linkedin: "#",
    specialties: ["Next.js", "Shopify", "UI/UX"],
  },
  {
    name: "Aisha Khan",
    role: "E-commerce Strategist",
    bio: "E-commerce expert who has built and scaled 30+ Shopify stores from launch to six figures. Specializes in product research, store optimization, and omnichannel growth.",
    avatar: "AK",
    linkedin: "#",
    specialties: ["Shopify", "Product Research", "Marketplace Strategy"],
  },
  {
    name: "Zain Ul Abideen",
    role: "Paid Ads Manager",
    bio: "Meta and Google Ads specialist who has managed over $2M in ad spend. Focuses on creative testing frameworks, attribution modeling, and scaling high-ROAS campaigns.",
    avatar: "ZA",
    linkedin: "#",
    specialties: ["Meta Ads", "Google Ads", "TikTok Ads"],
  },
  {
    name: "Fatima Noor",
    role: "Creative Director",
    bio: "Brand strategist and designer with an eye for visual systems that convert. Leads all branding, graphic design, and visual content production at Think Hawks.",
    avatar: "FN",
    linkedin: "#",
    specialties: ["Branding", "Graphic Design", "Visual Strategy"],
  },
];

// ─── Academy ─────────────────────────────────────────────────────────────────

export const academyModules = [
  {
    number: "01",
    title: "Introduction to E-commerce",
    description: "Understand the e-commerce landscape, business models, and how to identify your niche before investing a rupee.",
    topics: ["E-commerce business models", "Niche & market selection", "Pakistani & international market overview", "Legal & business registration basics"],
    duration: "Week 1",
  },
  {
    number: "02",
    title: "Shopify Basics",
    description: "Learn the Shopify platform from the ground up — navigation, dashboard, plans, and the Shopify ecosystem.",
    topics: ["Shopify plans & pricing", "Dashboard walkthrough", "Shopify apps ecosystem", "Shopify vs WooCommerce vs other platforms"],
    duration: "Week 1",
  },
  {
    number: "03",
    title: "Store Setup & Configuration",
    description: "Build a professional, fully functional Shopify store ready to receive orders and payments.",
    topics: ["Domain setup", "Theme selection & customization", "Navigation & collections", "Local & international payment gateway integration"],
    duration: "Week 2",
  },
  {
    number: "04",
    title: "Branding Your Store",
    description: "Create a memorable brand identity that builds trust, drives loyalty, and sets your store apart from the competition.",
    topics: ["Logo & color palette creation", "Brand voice & tone", "Photography & visual guidelines", "Product packaging design basics"],
    duration: "Week 2",
  },
  {
    number: "05",
    title: "Product Research",
    description: "Learn proven frameworks to find winning products with strong demand, healthy margins, and low competition.",
    topics: ["Product research tools (Minea, AdSpy, EcomHunt)", "Trend analysis", "Demand validation methods", "Margin & profitability calculation"],
    duration: "Week 3",
  },
  {
    number: "06",
    title: "Supplier Research & Sourcing",
    description: "Find reliable suppliers locally and internationally to ensure product quality, fast shipping, and healthy margins.",
    topics: ["Alibaba, 1688, and local supplier directories", "Supplier vetting & quality control", "MOQ negotiation", "Dropshipping vs inventory model"],
    duration: "Week 3",
  },
  {
    number: "07",
    title: "Product Listings & Optimization",
    description: "Write and design product pages that convince, convert, and rank in search results.",
    topics: ["Conversion-focused product descriptions", "Professional product photography tips", "SEO for Shopify product pages", "Variant setup and pricing strategy"],
    duration: "Week 4",
  },
  {
    number: "08",
    title: "Meta Ads (Facebook & Instagram)",
    description: "Launch and scale profitable Facebook and Instagram advertising campaigns to drive consistent store sales.",
    topics: ["Business Manager & Pixel setup", "Campaign structure (TOF/MOF/BOF)", "Creative strategy & ad formats", "Audience research, testing & scaling"],
    duration: "Week 5",
  },
  {
    number: "09",
    title: "TikTok Ads",
    description: "Master TikTok's advertising platform — one of the highest-ROAS acquisition channels for modern e-commerce.",
    topics: ["TikTok Business Center setup", "TikTok Pixel integration", "Creative formats for e-commerce", "Audience targeting & budget scaling"],
    duration: "Week 6",
  },
  {
    number: "10",
    title: "Order Management & Fulfillment",
    description: "Build smooth, professional order management systems that delight customers and reduce refunds.",
    topics: ["Shopify Orders dashboard", "Fulfillment workflows", "Shipping & courier integration (TCS, Leopards, DHL)", "Returns & refund management"],
    duration: "Week 6",
  },
  {
    number: "11",
    title: "Scaling Your Store",
    description: "Apply advanced strategies to multiply revenue without multiplying your workload.",
    topics: ["Scaling Meta & TikTok Ads", "Email & SMS marketing with Klaviyo", "Upsell & cross-sell optimization", "International expansion strategies"],
    duration: "Week 7",
  },
  {
    number: "12",
    title: "Automation & Systems",
    description: "Build automations and SOPs that free your time so your business runs profitably with minimal manual work.",
    topics: ["Shopify Flow automations", "Zapier & Make integrations", "VA hiring & management", "Creating SOPs for your e-commerce team"],
    duration: "Week 8",
  },
];

// Each platform is taught as its own program. Shopify Mastery is the flagship —
// its full module breakdown is `academyModules` above.
export const academyTracks = [
  {
    icon: "Store",
    platform: "Shopify",
    title: "Shopify Mastery Program",
    duration: "8 weeks",
    modules: "12 modules",
    summary: "Our flagship program. Build, launch, and scale your own branded store from zero to consistent monthly revenue.",
    topics: [
      "Store setup, theme & branding",
      "Product and supplier research",
      "Local & international payment gateways",
      "Meta and TikTok ads",
      "Order fulfilment & customer support",
      "Scaling, automation & SOPs",
    ],
    color: "from-emerald-400 to-teal-500",
    flagship: true,
  },
  {
    icon: "Package",
    platform: "Amazon",
    title: "Amazon Seller & FBA Program",
    duration: "8 weeks",
    modules: "8 modules",
    summary: "Learn to run a profitable Amazon business — from account creation and product sourcing to FBA logistics and Sponsored Ads.",
    topics: [
      "Seller Central account setup",
      "Product hunting & profitability analysis",
      "Sourcing, shipping plans & FBA logistics",
      "Keyword research and listing optimization",
      "A+ Content & brand registry",
      "Sponsored Products, Brands & Display",
    ],
    color: "from-orange-400 to-amber-500",
    flagship: false,
  },
  {
    icon: "ShoppingBag",
    platform: "eBay",
    title: "eBay Seller Program",
    duration: "8 weeks",
    modules: "6 modules",
    summary: "The fastest, lowest-cost route to international buyers. Start selling with minimal capital and build a strong seller rating.",
    topics: [
      "Account setup & seller policies",
      "Listing titles, item specifics & search",
      "Pricing, auctions vs fixed price",
      "International shipping from Pakistan",
      "Feedback and seller rating management",
      "Scaling to a full eBay store",
    ],
    color: "from-blue-400 to-indigo-500",
    flagship: false,
  },
  {
    icon: "Gift",
    platform: "Etsy",
    title: "Etsy Shop Program",
    duration: "8 weeks",
    modules: "6 modules",
    summary: "Built for handmade, custom, vintage, and digital products. Learn to rank in Etsy search and turn browsers into repeat buyers.",
    topics: [
      "Shop setup, branding & policies",
      "Choosing a profitable Etsy niche",
      "Etsy SEO — tags, titles & attributes",
      "Product photography that sells",
      "Etsy Ads and promotions",
      "Reviews, repeat buyers & digital products",
    ],
    color: "from-rose-400 to-pink-500",
    flagship: false,
  },
];

export const academyFeatures = [
  {
    icon: "Users",
    title: "1-on-1 Mentorship",
    description: "Weekly personal sessions with industry experts who have built real 6-figure e-commerce businesses.",
  },
  {
    icon: "BookOpen",
    title: "Practical Assignments",
    description: "Hands-on tasks after every module — you build your actual store as you learn, not after.",
  },
  {
    icon: "Monitor",
    title: "Live Store Projects",
    description: "Work on real Shopify stores during the program and see live results from your own implementation.",
  },
  {
    icon: "Award",
    title: "Industry Certification",
    description: "Earn a Think Hawks Academy certificate recognized by e-commerce employers and clients alike.",
  },
  {
    icon: "MessageSquare",
    title: "24/7 Student Support",
    description: "Dedicated WhatsApp community, live Q&A sessions, and help desk — you're never stuck alone.",
  },
];

export const academyFaqs = [
  {
    question: "Who is this course designed for?",
    answer:
      "This course is designed for beginners who want to start an e-commerce or Shopify business, existing store owners who want to scale, and professionals looking to add e-commerce skills to their career. No prior experience is required.",
  },
  {
    question: "Do you only teach Shopify, or other platforms too?",
    answer:
      "We teach four platforms as separate programs: Shopify, Amazon, eBay, and Etsy. Each one runs for 8 weeks. Shopify Mastery is our flagship program and covers building your own branded store. The Amazon, eBay, and Etsy programs focus on selling through those marketplaces — account setup, listing optimization, platform search, and platform advertising. You can enroll in one program or combine several.",
  },
  {
    question: "Which program should I enroll in?",
    answer:
      "If you want your own brand and are willing to run ads, start with Shopify. If you want to sell products with existing search demand, start with Amazon. If you have limited starting capital, eBay is the cheapest way in. If your products are handmade, custom, vintage, or digital, choose Etsy. Message us and we will recommend the right program for your situation before you pay anything.",
  },
  {
    question: "Do I need a laptop or prior technical knowledge?",
    answer:
      "All you need is a laptop and a willingness to learn. No coding, design, or technical background is needed. We start from absolute zero and build up your skills step by step with practical, hands-on sessions.",
  },
  {
    question: "What is the total duration of the program?",
    answer:
      "Every program — Shopify, Amazon, eBay, and Etsy — runs for 8 weeks (2 months). Sessions are held twice a week (live + recorded), and each week includes one practical assignment tied to your real store or marketplace shop.",
  },
  {
    question: "Will I have a real Shopify store by the end?",
    answer:
      "Yes — that's the point. Unlike theoretical courses, this program guides you to build and launch your actual Shopify store throughout the program. By graduation, you won't just have a certificate — you'll have a live, revenue-generating store.",
  },
  {
    question: "Is the program online or in-person?",
    answer:
      "The program is primarily online (Zoom-based) with optional in-person sessions at our Lahore office (Al Hafeez Shopping Mall, Gulberg III) for students in Lahore. All sessions are recorded for replay.",
  },
  {
    question: "What is the enrollment fee and are there payment plans?",
    answer:
      "We offer flexible payment plans to make the program accessible. Contact us via WhatsApp or the enrollment form to get current pricing and available installment options. Batch seats are limited to ensure personal attention.",
  },
  {
    question: "Will I receive a certificate?",
    answer:
      "Yes. Upon successful completion of all modules and assignments, you will receive a Think Hawks Academy Certificate of Completion in Shopify & E-commerce, which you can share on LinkedIn and use with clients or employers.",
  },
  {
    question: "Is there any post-course support?",
    answer:
      "Absolutely. Graduates join our permanent alumni WhatsApp group where mentors continue to answer questions, share new strategies, and help with scaling challenges. We don't disappear after the course ends.",
  },
];

// ─── E-commerce page data ─────────────────────────────────────────────────────

export const ecommerceServices = [
  {
    icon: "Store",
    title: "Shopify Store Development",
    description: "Custom-built Shopify stores designed to convert. From theme customization to checkout optimization — every element built for sales.",
    points: ["Custom theme development", "Mobile-first design", "Speed & performance optimization", "Checkout & UX optimization"],
    color: "from-emerald-400 to-teal-500",
  },
  {
    icon: "Package",
    title: "Product Research & Listings",
    description: "Data-driven product selection and listing optimization that puts the right products in front of ready-to-buy customers.",
    points: ["Winning product research", "Competitor analysis", "SEO-optimized product descriptions", "Professional product imagery guidance"],
    color: "from-blue-400 to-indigo-500",
  },
  {
    icon: "BarChart3",
    title: "E-commerce Marketing",
    description: "Full-funnel marketing strategies combining Meta Ads, Google Shopping, TikTok, email, and SEO to maximize your store's revenue.",
    points: ["Meta & Google Shopping Ads", "TikTok performance campaigns", "Email & SMS automation", "E-commerce SEO"],
    color: "from-sky-500 to-sky-700",
  },
  {
    icon: "Settings",
    title: "Complete Store Management",
    description: "Let us handle the day-to-day operations of your Shopify store and marketplace accounts so you can focus on growing your business.",
    points: ["Inventory & order management", "Customer support handling", "Amazon, eBay & Etsy listing updates", "Performance monitoring"],
    color: "from-orange-400 to-amber-500",
  },
  {
    icon: "CreditCard",
    title: "Payment Gateway Integration",
    description: "Seamless payment experiences for both local Pakistani buyers and international customers.",
    points: ["JazzCash, EasyPaisa, HBL", "Stripe & PayPal integration", "Multi-currency support", "Secure checkout flows"],
    color: "from-pink-400 to-rose-500",
  },
  {
    icon: "Globe",
    title: "International E-commerce",
    description: "Expand beyond Pakistan to reach buyers in the UK, USA, Canada, UAE, and beyond — on your own store and on global marketplaces.",
    points: ["International shipping setup", "Currency & tax configuration", "Cross-border SEO strategy", "Amazon, eBay & Etsy marketplace strategy"],
    color: "from-teal-400 to-cyan-500",
  },
];

// Compact "platforms at a glance" strip on the e-commerce page. Depth for the
// three marketplaces lives in `marketplaceServices` below.
export const ecommercePlatforms = [
  {
    icon: "Store",
    name: "Shopify",
    tagline: "Your own branded storefront",
    color: "from-emerald-400 to-teal-500",
  },
  {
    icon: "Package",
    name: "Amazon",
    tagline: "The world's largest marketplace",
    color: "from-orange-400 to-amber-500",
  },
  {
    icon: "ShoppingBag",
    name: "eBay",
    tagline: "Global buyers, low barrier to entry",
    color: "from-blue-400 to-indigo-500",
  },
  {
    icon: "Gift",
    name: "Etsy",
    tagline: "Where handmade and niche products win",
    color: "from-rose-400 to-pink-500",
  },
];

// ─── Marketplace Management ───────────────────────────────────────────────────

export const marketplaceServices = [
  {
    icon: "Package",
    platform: "Amazon",
    title: "Amazon Store Creation & Management",
    description:
      "From a brand-new Seller Central account to a store that ranks and sells. We build your catalogue, win the Buy Box, and run the ads that keep orders coming.",
    highlights: [
      "Seller Central & FBA account setup",
      "Keyword-driven listings and A+ Content",
      "Buy Box, pricing & inventory strategy",
      "Sponsored Products, Brands & Display",
    ],
    color: "from-orange-400 to-amber-500",
    accent: "text-amber-500",
  },
  {
    icon: "ShoppingBag",
    platform: "eBay",
    title: "eBay Store Creation & Management",
    description:
      "The fastest, lowest-cost route to international buyers. We set up your seller account, publish listings that surface in eBay search, and protect your seller rating.",
    highlights: [
      "Seller account, policies & store subscription",
      "Titles, item specifics & eBay SEO",
      "Auction and fixed-price pricing strategy",
      "Feedback, disputes & seller rating care",
    ],
    color: "from-blue-400 to-indigo-500",
    accent: "text-indigo-500",
  },
  {
    icon: "Gift",
    platform: "Etsy",
    title: "Etsy Store Creation & Management",
    description:
      "Built for handmade, custom, vintage, and digital products. We launch a shop with a clear brand, rank it in Etsy search, and turn first-time buyers into repeat ones.",
    highlights: [
      "Shop setup, branding, banners & policies",
      "Etsy SEO — tags, titles & attributes",
      "Product photography direction",
      "Etsy Ads, promotions & review growth",
    ],
    color: "from-rose-400 to-pink-500",
    accent: "text-rose-500",
  },
];

// The end-to-end process applied to every marketplace account we run.
export const marketplaceProcess = [
  {
    icon: "Store",
    title: "Store Setup",
    description: "Account registration, verification, branding, policies, and every setting configured correctly the first time.",
  },
  {
    icon: "Package",
    title: "Product Listings",
    description: "Full catalogue creation with clean titles, bullet points, descriptions, variants, and compliant category data.",
  },
  {
    icon: "TrendingUp",
    title: "Listing Optimization",
    description: "Keyword research and ongoing testing of titles, images, and pricing so your products rank and convert.",
  },
  {
    icon: "Settings",
    title: "Account Management",
    description: "Daily health monitoring, policy compliance, inventory levels, and fast resolution of account issues.",
  },
  {
    icon: "Truck",
    title: "Order Handling",
    description: "Order processing, courier bookings, tracking updates, returns, and refunds handled without you lifting a finger.",
  },
  {
    icon: "Headphones",
    title: "Customer Support",
    description: "Buyer messages answered in your brand voice, disputes managed, and reviews earned rather than chased.",
  },
  {
    icon: "BarChart3",
    title: "Ongoing Growth",
    description: "Advertising, new product launches, seasonal pushes, and a monthly report showing exactly what earned what.",
  },
];

export const ecommerceStats = [
  { value: "50+", label: "Shopify Stores Built", icon: "Store" },
  { value: "$2M+", label: "Client Revenue Generated", icon: "DollarSign" },
  { value: "6.8x", label: "Average ROAS Achieved", icon: "TrendingUp" },
  { value: "48h", label: "Average Store Launch Time", icon: "Zap" },
];

export const ecommerceFaqs = [
  {
    question: "How long does it take to build a Shopify store?",
    answer: "A standard Shopify store takes 2–5 weeks depending on complexity. A basic store with up to 50 products can go live in as little as 7–10 days. Enterprise stores with custom development take 4–8 weeks. We provide a clear timeline after our initial scope call.",
  },
  {
    question: "What is the cost of Shopify development in Pakistan?",
    answer: "Our Shopify development packages start from PKR 80,000 for a basic store and scale based on customization, number of products, and integrations. We also offer ongoing management retainers. Contact us for a custom quote tailored to your specific requirements.",
  },
  {
    question: "Which payment gateways work best for Pakistani e-commerce?",
    answer: "For local sales, we recommend JazzCash and EasyPaisa for maximum coverage, plus card payments via 2Checkout or HBL PayConnect. For international expansion, Stripe and PayPal are the standard. We handle the full technical integration for all of these.",
  },
  {
    question: "Can you help me sell internationally from Pakistan?",
    answer: "Yes. We specialize in cross-border e-commerce from Pakistan. We handle Shopify Markets setup, multi-currency pricing, international shipping configuration, VAT/GST compliance basics, and country-specific marketing campaigns. We've helped Pakistani sellers reach buyers in the UK, UAE, USA, and Canada.",
  },
  {
    question: "Do you also manage the store after it's built?",
    answer: "Yes — our Complete Store Management service handles everything ongoing: inventory updates, new product listings, order processing, customer queries, promotional campaign setup, and monthly performance reporting. You get a professional e-commerce operations team at a fraction of the cost of in-house staff.",
  },
  {
    question: "Can you help with Amazon, eBay, Etsy or Daraz in addition to Shopify?",
    answer: "Absolutely. We offer full account setup, listing optimization, and ongoing management for Amazon, eBay, Etsy, and Daraz alongside Shopify. Many of our clients run a Shopify store and marketplace accounts at the same time for maximum reach.",
  },
  {
    question: "Which platform should I start with — Shopify, Amazon, eBay or Etsy?",
    answer: "It depends on your product and budget. Shopify suits brands that want full control and plan to run their own ads. Amazon suits products with proven search demand and room for FBA margins. eBay is the fastest, lowest-cost way to reach international buyers. Etsy is best for handmade, custom, vintage, and digital products. On your free consultation call we recommend the right starting platform and a realistic path to adding the others.",
  },
  {
    question: "Can you manage more than one platform at the same time?",
    answer: "Yes. Multi-channel selling is what we do best. We keep inventory, pricing, and product data consistent across your Shopify store and your Amazon, eBay, and Etsy accounts, and give you one monthly report covering every channel so you can see which one earns you the most.",
  },
];

// ─── Location / Maps ──────────────────────────────────────────────────────────
// No API key required — Google Maps "output=embed" + search URLs work directly.

export const OFFICE_ADDRESS = "Al Hafeez Shopping Mall, Gulberg III, Lahore, Pakistan";
const MAPS_QUERY = "Al+Hafeez+Shopping+Mall+Gulberg+III+Lahore";
export const MAPS_PLACE_URL = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`;

// ─── Blog Article Content ─────────────────────────────────────────────────────
// Keyed by post slug. Section-based so the [slug] page renders consistent layout.

export type BlogTable = {
  headers: string[];
  rows: string[][];
};

export type BlogSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: BlogTable;
};

export const blogContent: Record<string, BlogSection[]> = {
  "seo-strategies-2025": [
    {
      heading: "Why SEO now spans both Google Search and AI answer engines",
      paragraphs: [
        "Organic visibility is no longer just ten blue links. Google AI Overviews, AI Mode, ChatGPT Search, and Perplexity now synthesize answers directly from well-structured, authoritative web pages. Brands that still chase isolated keywords with thin 300-word pages get filtered out of both classic rankings and AI citations.",
        "The encouraging reality from Google's own Search Central guidance is that strong technical foundations and people-first clarity power both surfaces at once. When crawlers can parse your HTML cleanly and human buyers get concrete answers immediately, you win twice.",
      ],
    },
    {
      heading: "Core technical SEO priorities to fix first",
      paragraphs: [
        "Before publishing new articles, verify that search engines and AI discovery bots (`Googlebot`, `Bingbot`, `OAI-SearchBot`, `Claude-SearchBot`, and `PerplexityBot`) can access and index every revenue page without friction.",
      ],
      bullets: [
        "Server-side rendered HTML: Keep headings, body copy, FAQs, and JSON-LD schema present in initial HTML rather than hidden behind client-only tabs or JavaScript hydration.",
        "Self-referencing canonicals & clean XML sitemaps: Ensure every indexable URL points to itself and your sitemap uses accurate modification dates rather than identical auto-generated timestamps.",
        "Core Web Vitals discipline: Target LCP <= 2.5s, INP <= 200ms, and CLS <= 0.1 by compressing images to AVIF/WebP and avoiding layout-shifting animations above the fold.",
        "Entity & Schema.org graphs: Link Organization/LocalBusiness, Service, Course, BlogPosting, and BreadcrumbList entities using consistent @id references and verified sameAs profiles.",
      ],
    },
    {
      heading: "On-page & GEO structure: how to make pages citable",
      paragraphs: [
        "AI systems evaluate passages, not just entire domains. Front-loading a direct 40–60 word answer under clear question-style H2 headings, backing claims with specific metrics, and organizing comparisons into HTML tables makes your content far easier to extract and quote accurately.",
      ],
      table: {
        headers: ["Optimization Layer", "Classic Search Impact", "Generative AI (GEO) Impact"],
        rows: [
          ["SSR HTML & Clean Canonicals", "Prevents index drops & duplicate dilution", "Readable by non-JS bots like GPTBot & PerplexityBot"],
          ["Topical Clusters & Fan-Out Coverage", "Builds authority across commercial queries", "Matches multi-query fan-out retrieval in AI Mode"],
          ["Direct Answer Blocks & Tables", "Improves featured snippet & dwell signals", "High passage extractability for ChatGPT & Perplexity"],
          ["Named Experts & Real Proof", "Strengthens E-E-A-T trust signals", "Reduces vague summaries and earns source attribution"],
        ],
      },
    },
    {
      heading: "Your 90-day execution checklist",
      bullets: [
        "Audit title tags and meta descriptions across all core pages so each targets one primary intent without duplicate brand boilerplate.",
        "Map each core service to a dedicated landing page supported by 2–4 educational guides linked back with descriptive anchor text.",
        "Optimize Google Business Profile categories, NAP consistency, and local citations if you serve regional markets like Lahore alongside international clients.",
        "Publish a clean /llms.txt and machine-readable pricing summary so autonomous research tools accurately cite your plans.",
      ],
    },
  ],
  "facebook-ad-funnel-guide": [
    {
      heading: "Why cold Meta traffic rarely converts on the first impression",
      paragraphs: [
        "Most wasted Facebook and Instagram ad spend comes from running conversion ads straight at cold prospects with generic product photos and expecting immediate purchases or consultation bookings. Cold audiences do not know your brand yet—they scroll past unless the creative hooks a specific problem first.",
        "A structured full-funnel Meta campaign separates prospecting, trust-building, and closing into distinct jobs so your budget compounds instead of burning out.",
      ],
    },
    {
      heading: "The three-stage Meta Ads funnel architecture",
      bullets: [
        "Top of Funnel (TOFU — Demand Creation): Use problem-led Reels, founder explainers, or before-and-after hooks to reach broad or Advantage+ audiences and build cheap engagement pools.",
        "Middle of Funnel (MOFU — Consideration & Proof): Retarget 30-day video viewers and page engagers with unedited client results, comparison carousels, and customer reviews.",
        "Bottom of Funnel (BOFU — Conversion): Retarget 7–14 day website visitors and add-to-cart users with clear offers, shipping/COD clarity, or free consultation CTAs.",
      ],
      table: {
        headers: ["Funnel Stage", "Audience", "Best Creative Formats", "Primary KPI"],
        rows: [
          ["TOFU", "Broad / Interest / Lookalike", "9:16 Reels, UGC hooks, problem callouts", "Thumbstop rate, CTR, cost per landing-page view"],
          ["MOFU", "Social engagers & video viewers", "Carousels, case study proof, FAQs", "Click-through rate, add-to-cart / lead intent"],
          ["BOFU", "Site visitors & cart abandoners", "Dynamic product ads, offer reminders, testimonials", "ROAS, Cost Per Acquisition (CPA)"],
        ],
      },
    },
    {
      heading: "Tracking hygiene and weekly creative iteration",
      paragraphs: [
        "Before scaling daily spend, pair browser Meta Pixel with server-side Conversions API (CAPI) and deduplicated event IDs so checkout and lead events match accurately across iOS and Android privacy limits. Test 3–5 distinct creative hooks weekly against a control winner, and evaluate performance by blended Marketing Efficiency Ratio alongside platform ROAS.",
      ],
    },
  ],
  "website-conversion-optimization": [
    {
      heading: "Why traffic alone cannot fix a leaking website",
      paragraphs: [
        "Doubling ad spend or SEO rankings on a website that converts at 0.8% instead of 2.4% wastes two-thirds of every acquisition rupee. Most conversion bottlenecks are not exotic design flaws—they are basic clarity, speed, and trust gaps visible within the first five seconds on mobile.",
      ],
    },
    {
      heading: "Five conversion leaks we fix most often",
      bullets: [
        "Delayed above-the-fold rendering: Heavy hero animations starting at opacity 0 or uncompressed banners inflate Largest Contentful Paint past 3 seconds on mobile data.",
        "Vague hero headlines: Clever slogans that fail to state what you sell, who it is for, and why it matters force visitors to bounce.",
        "Buried or competing CTAs: Multiple weak links instead of one primary action ('Get Free Consultation' or 'Add to Cart') split visitor attention.",
        "Friction-heavy forms & checkout: Asking for 10 mandatory fields or hiding shipping/COD details until the final checkout step spikes abandonment.",
        "Unverifiable proof: Generic praise without named clients, dashboard screenshots, or clear service guarantees fails skeptical buyers.",
      ],
      table: {
        headers: ["Diagnostic Signal", "Likely Cause", "High-Leverage Fix"],
        rows: [
          ["High mobile bounce (<10s)", "Slow LCP or unclear above-the-fold H1", "Serve immediate SSR text, compress images, clarify value prop"],
          ["Low form starts", "Too many fields or weak offer framing", "Trim to essential fields and add response-time SLA"],
          ["High cart abandonment", "Surprise shipping fees or missing COD/JazzCash", "State delivery fees, COD, and payment badges on product page"],
        ],
      },
    },
    {
      heading: "How to prioritize CRO wins in one week",
      paragraphs: [
        "Start by opening your highest-traffic landing page on a mid-range smartphone over 4G. Rewrite the hero headline for concrete specificity, place one unmistakable primary CTA above the fold, move real proof directly beside the form or buy button, and verify GA4 event tracking before running your first A/B test.",
      ],
    },
  ],
  "social-media-guide-small-business": [
    {
      heading: "Depth on two platforms beats burnout on six",
      paragraphs: [
        "Small business teams frequently spread thin across Facebook, Instagram, LinkedIn, TikTok, X, and YouTube—publishing recycled graphics twice a month with zero traction. Sustainable social growth comes from choosing the 1–2 channels where your buyers actively research and interact.",
      ],
    },
    {
      heading: "Choosing platforms by business model",
      table: {
        headers: ["Business Type", "Primary Platforms", "Highest-Performing Content"],
        rows: [
          ["Local Retail & Food (Pakistan)", "Instagram + Facebook + TikTok", "Short Reels, behind-the-scenes, customer unboxings, WhatsApp offers"],
          ["D2C Skincare & Fashion", "Instagram + TikTok", "UGC try-ons, before/after results, creator tutorials"],
          ["B2B & Agencies", "LinkedIn + YouTube", "Case study breakdowns, tactical checklists, founder POV posts"],
        ],
      },
    },
    {
      heading: "A repeatable weekly content system",
      bullets: [
        "Follow the 40/30/20/10 mix: 40% educational/how-to, 30% proof & client wins, 20% founder/team behind-the-scenes, and 10% direct offers.",
        "Batch-film 4 short vertical videos in one 90-minute session per month rather than scrambling daily.",
        "Treat DMs and comments as a sales channel—fast, helpful replies convert profile visitors into WhatsApp or consultation bookings.",
        "Audit monthly by saves, shares, profile link clicks, and DM inquiries rather than raw likes.",
      ],
    },
  ],
  "google-ads-vs-facebook-ads-2025": [
    {
      heading: "Demand capture vs demand creation",
      paragraphs: [
        "Comparing Google Ads and Meta (Facebook & Instagram) Ads as direct substitutes misses how buyers behave. Google Search and Shopping capture people who already know they have a problem and are actively looking to buy or hire today. Meta Ads interrupt people mid-scroll to introduce an offer they were not searching for yet.",
      ],
    },
    {
      heading: "Side-by-side comparison for budget planning",
      table: {
        headers: ["Dimension", "Google Ads (Search & Shopping)", "Meta Ads (Facebook & Instagram)"],
        rows: [
          ["Buyer Intent", "High active intent ('SEO agency Lahore')", "Discovery & passive browsing intent"],
          ["Best For", "Local services, B2B, urgent needs, Google Shopping", "D2C e-commerce, visual products, impulse/offer funnels"],
          ["Creative Dependency", "Lower — keyword match & landing page relevance dominate", "Very high — Reels, hooks, and static ads drive CPA"],
          ["Recommended Starting Spend", "$500–$1,000/month minimum", "$500–$1,000/month minimum"],
          ["Speed to Data", "Days for high-search categories", "Days, requires creative testing iterations"],
        ],
      },
    },
    {
      heading: "How to decide—and when to combine both",
      paragraphs: [
        "If people already search Google for what you sell (such as dental clinics, Shopify agencies, or B2B software), start with exact- and phrase-match Google Search. If you are launching a new skincare, apparel, or lifestyle brand nobody is searching by name yet, start with Meta Reels and Advantage+ Shopping.",
        "Once your first channel is profitable, layer the second: use Meta to build demand and Google Search + Shopping to capture branded and high-intent buyers before competitors bid on your category.",
      ],
    },
  ],
  "content-marketing-roi-guide": [
    {
      heading: "Why pageviews alone mislead marketing teams",
      paragraphs: [
        "A top-of-funnel glossary article can bring 10,000 monthly visits and zero consultations if it attracts students instead of buyers. Content marketing earns budget when it maps directly to commercial problems, moves readers to service or product pages, and gets tracked through to revenue.",
      ],
    },
    {
      heading: "The four content KPIs that predict revenue",
      bullets: [
        "Qualified organic leads: Contact form submissions, WhatsApp clicks, or store orders originating on blog or pillar landing pages.",
        "Assisted conversions in GA4: Prospects who read a comparison guide first and return days later via branded search or direct URL to convert.",
        "Commercial-intent rankings & AI citations: Visibility for high-value comparison and solution queries in Google Search, AI Overviews, and ChatGPT.",
        "Newsletter-to-lead conversion rate: Percentage of email subscribers who eventually request an audit or proposal.",
      ],
    },
    {
      heading: "Setting up lightweight attribution in one afternoon",
      paragraphs: [
        "Link every article to a relevant service page with clear contextual anchors, tag newsletter links with consistent UTM parameters, configure GA4 key events on form submission and WhatsApp/email clicks, and review landing-page pipeline quarterly so budget shifts toward topics that actually close customers.",
      ],
    },
  ],
  "shopify-store-pakistan-guide": [
    {
      heading: "What makes a Pakistani Shopify store profitable",
      paragraphs: [
        "Launching a Shopify store from Pakistan is straightforward technically, but profitability depends on unit economics, reliable COD operations, and mobile speed. With the majority of local shoppers browsing on mid-range smartphones over mobile data, clean themes and fast trust signals matter far more than flashy animations.",
      ],
    },
    {
      heading: "Step-by-step launch checklist for Pakistan",
      bullets: [
        "Validate margins before building: Factor product COGS, packaging, courier COD fees, return-to-origin (RTO) rates, and Meta/TikTok CPA before locking retail prices.",
        "Configure payments for buyer confidence: Support Cash on Delivery (COD) with order verification alongside JazzCash, EasyPaisa, and card gateways (HBL Pay / 2Checkout)—or Stripe/PayPal for international Shopify Markets.",
        "Integrate local couriers: Connect TCS, Leopards, or PostEx apps for automated air waybill generation and tracking SMS/WhatsApp updates.",
        "Optimize product pages for mobile CRO & SEO: Add real product photos, delivery timelines, clear return policies, and descriptive schema-ready product copy.",
      ],
      table: {
        headers: ["Market Focus", "Recommended Payments", "Logistics Stack"],
        rows: [
          ["Domestic Pakistan", "COD + JazzCash + EasyPaisa + HBL Pay", "TCS, Leopards, PostEx with WhatsApp confirmation"],
          ["Cross-Border (UK/US/UAE)", "Stripe, PayPal, Shopify Payments (via eligible entity)", "DHL, FedEx, Skynet or 3PL fulfillment"],
        ],
      },
    },
    {
      heading: "From launch week to consistent daily orders",
      paragraphs: [
        "Start with a focused catalog of 5–15 high-margin SKUs rather than 200 unvetted products. Launch structured Meta and TikTok creative tests, confirm COD orders quickly via WhatsApp to minimize failed deliveries, and layer Klaviyo email/SMS flows so repeat buyers compound your profit margin.",
      ],
    },
  ],
  "shopify-vs-woocommerce-vs-daraz-pakistan": [
    {
      heading: "Choosing the right e-commerce stack in Pakistan",
      paragraphs: [
        "Pakistani e-commerce sellers typically choose between building on Shopify, self-hosting WooCommerce on WordPress, or selling through Daraz's marketplace traffic. Each platform trades off speed, margin, and ownership differently.",
      ],
    },
    {
      heading: "Platform comparison for Pakistani sellers",
      table: {
        headers: ["Factor", "Shopify", "WooCommerce (WordPress)", "Daraz"],
        rows: [
          ["Time to Launch", "Fastest (1–3 weeks)", "Moderate (2–5 weeks)", "Fastest for listing only (days)"],
          ["Brand & Customer Ownership", "100% yours (data, email, pixel)", "100% yours", "Owned by marketplace; limited retargeting"],
          ["Technical Maintenance", "Managed hosting & security", "Requires hosting, SSL, plugin upkeep", "Handled by Daraz"],
          ["Margins & Fees", "Monthly subscription + low gateway fees", "Hosting + gateway fees only", "Marketplace commissions & price competition"],
          ["Best Use Case", "Scaling D2C brands & paid ads", "Content-heavy stores with WordPress teams", "High-volume price-competitive catalog items"],
        ],
      },
    },
    {
      heading: "The dual-channel strategy most winning brands use",
      paragraphs: [
        "Instead of treating marketplaces and owned stores as an either-or decision, use Daraz (and globally, Amazon, eBay, or Etsy) to capture existing marketplace demand while routing social ads, influencers, and SEO traffic to your own Shopify storefront where you control customer relationships, repeat email revenue, and brand equity.",
      ],
    },
  ],
};
