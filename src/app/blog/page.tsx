import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { BackToTop } from "@/components/ui/BackToTop";
import { BlogPageContent } from "./BlogPageContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildPageMetadata, SITE_URL, ORGANIZATION_ID, webPageJsonLd } from "@/lib/seo";
import { blogPosts } from "@/lib/data";

const PAGE_DESCRIPTION =
  "Practitioner guides on technical SEO, Google AI Overviews, Meta & Google Ads, conversion rate optimization, and Shopify e-commerce growth from the Think Hawks team.";

export const metadata: Metadata = buildPageMetadata({
  title: "Digital Marketing, SEO & E-commerce Blog",
  description: PAGE_DESCRIPTION,
  path: "/blog",
  keywords: [
    "digital marketing blog Pakistan",
    "SEO guides Lahore",
    "Shopify Pakistan guide",
    "Meta Ads funnel tips",
  ],
});

export default function BlogPage() {
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/blog#blog`,
    name: "Think Hawks Digital Marketing Blog",
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/blog`,
    publisher: { "@id": ORGANIZATION_ID },
    blogPost: blogPosts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${SITE_URL}/blog/${post.slug}`,
      datePublished: post.publishedIso,
      dateModified: post.modifiedIso,
      author: { "@type": "Person", name: post.author },
    })),
  };

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            path: "/blog",
            name: "Think Hawks Digital Marketing Blog",
            description: PAGE_DESCRIPTION,
            type: "CollectionPage",
          }),
          blogSchema,
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
        ]}
      />
      <Navbar />
      <main>
        <BlogPageContent />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
