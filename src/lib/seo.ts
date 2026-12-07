import type { Metadata } from "next";

export const SITE_URL = "https://thinkhawks.com";
export const SITE_NAME = "Think Hawks";
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const DEFAULT_OG_IMAGE = `${SITE_URL}/opengraph-image`;

export const VERIFIED_SOCIALS = [
  "https://www.facebook.com/thinkhawks",
  "https://instagram.com/thinkhawks",
  "https://linkedin.com/company/thinkhawks",
  "https://twitter.com/thinkhawks",
  "https://youtube.com/@thinkhawks",
];

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogTitle?: string;
  ogDescription?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  absoluteTitle?: boolean;
  noIndex?: boolean;
};

/**
 * Builds consistent page-level Metadata with self-referencing canonical URLs,
 * Open Graph tags, Twitter Cards, and optional article timestamps.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogTitle,
  ogDescription,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  absoluteTitle = false,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const socialTitle = ogTitle ?? `${title} | ${SITE_NAME}`;
  const socialDescription = ogDescription ?? description;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      locale: "en_US",
      url: canonicalUrl,
      siteName: SITE_NAME,
      title: socialTitle,
      description: socialDescription,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — Digital Marketing & E-commerce Agency`,
        },
      ],
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime,
            authors,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: [DEFAULT_OG_IMAGE],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
  };
}

export function organizationGraphJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["ProfessionalService", "Organization"],
        "@id": ORGANIZATION_ID,
        name: SITE_NAME,
        url: SITE_URL,
        description:
          "Full-service digital marketing, SEO, web development, paid advertising, and e-commerce growth agency based in Lahore, Pakistan, serving local and international businesses.",
        foundingDate: "2024",
        email: "info@thinkhawks.com",
        telephone: ["+1-936-930-0119", "+92-328-458-0621", "+92-326-212-4461"],
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon.png`,
          width: 149,
          height: 159,
        },
        image: `${SITE_URL}/opengraph-image`,
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Al Hafeez Shopping Mall, Gulberg III",
          addressLocality: "Lahore",
          addressRegion: "Punjab",
          addressCountry: "PK",
        },
        areaServed: [
          { "@type": "Country", name: "Pakistan" },
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "Canada" },
          { "@type": "Country", name: "United Arab Emirates" },
          { "@type": "Country", name: "Australia" },
        ],
        knowsAbout: [
          "Search Engine Optimization",
          "Technical SEO",
          "Generative Engine Optimization",
          "Social Media Marketing",
          "Google Ads",
          "Meta Ads",
          "Shopify Store Development",
          "Amazon Seller Central",
          "eBay Store Management",
          "Etsy Shop SEO",
          "Next.js Web Development",
          "Conversion Rate Optimization",
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+1-936-930-0119",
            contactType: "sales",
            areaServed: ["US", "CA", "GB", "AU"],
            availableLanguage: ["English"],
          },
          {
            "@type": "ContactPoint",
            telephone: "+92-328-458-0621",
            contactType: "customer service",
            areaServed: ["PK", "AE"],
            availableLanguage: ["English", "Urdu"],
          },
        ],
        sameAs: VERIFIED_SOCIALS,
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: "en",
        publisher: {
          "@id": ORGANIZATION_ID,
        },
      },
    ],
  };
}

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function webPageJsonLd({
  path,
  name,
  description,
  type = "WebPage",
}: {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
}) {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
  };
}

export function serviceJsonLd({
  id,
  title,
  description,
  category,
}: {
  id: string;
  title: string;
  description: string;
  category: string;
}) {
  const url = `${SITE_URL}/services/${id}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: title,
    description,
    serviceType: category,
    url,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: [
      { "@type": "Country", name: "Pakistan" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "Canada" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
  };
}

export function servicesItemListJsonLd(
  items: ReadonlyArray<{ id: string; title: string; description: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Think Hawks Digital Marketing & Web Development Services",
    itemListElement: items.map((s, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: s.title,
      url: `${SITE_URL}/services/${s.id}`,
    })),
  };
}

export function academyCoursesJsonLd(
  tracks: ReadonlyArray<{
    platform: string;
    title: string;
    summary: string;
    duration: string;
  }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Think Hawks Academy E-commerce Programs",
    itemListElement: tracks.map((track, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Course",
        name: track.title,
        description: track.summary,
        provider: {
          "@type": "EducationalOrganization",
          name: "Think Hawks Academy",
          url: `${SITE_URL}/academy`,
          parentOrganization: { "@id": ORGANIZATION_ID },
        },
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: ["online", "onsite"],
          courseWorkload: track.duration,
          location: {
            "@type": "Place",
            name: "Think Hawks Office — Al Hafeez Shopping Mall, Gulberg III, Lahore",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Al Hafeez Shopping Mall, Gulberg III",
              addressLocality: "Lahore",
              addressCountry: "PK",
            },
          },
        },
      },
    })),
  };
}

export function blogPostingJsonLd({
  slug,
  title,
  excerpt,
  category,
  authorName,
  authorRole,
  publishedIso,
  modifiedIso,
  wordCount,
}: {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  authorName: string;
  authorRole?: string;
  publishedIso: string;
  modifiedIso: string;
  wordCount: number;
}) {
  const url = `${SITE_URL}/blog/${slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: title,
    description: excerpt,
    articleSection: category,
    wordCount,
    inLanguage: "en",
    datePublished: publishedIso,
    dateModified: modifiedIso,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    image: DEFAULT_OG_IMAGE,
    author: {
      "@type": "Person",
      name: authorName,
      ...(authorRole ? { jobTitle: authorRole } : {}),
      worksFor: { "@id": ORGANIZATION_ID },
    },
    publisher: { "@id": ORGANIZATION_ID },
  };
}
