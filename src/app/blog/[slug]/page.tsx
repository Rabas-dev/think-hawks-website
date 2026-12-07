import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { BackToTop } from "@/components/ui/BackToTop";
import { BlogPostContent } from "./BlogPostContent";
import { blogContent, blogPosts } from "@/lib/data";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogPostingJsonLd, breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

function estimateWordCount(slug: string, excerpt: string, keyTakeaway: string): number {
  const sections = blogContent[slug] ?? [];
  const textParts = [
    excerpt,
    keyTakeaway,
    ...sections.flatMap((s) => [
      s.heading,
      ...(s.paragraphs ?? []),
      ...(s.bullets ?? []),
      ...(s.table ? s.table.headers : []),
      ...(s.table ? s.table.rows.flat() : []),
    ]),
  ];
  return textParts.join(" ").trim().split(/\s+/).filter(Boolean).length;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};

  return buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.publishedIso,
    modifiedTime: post.modifiedIso,
    authors: [post.author],
    keywords: [post.category, "Think Hawks", "digital marketing", "Pakistan"],
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const wordCount = estimateWordCount(post.slug, post.excerpt, post.keyTakeaway);

  return (
    <>
      <JsonLd
        data={[
          blogPostingJsonLd({
            slug: post.slug,
            title: post.title,
            excerpt: post.excerpt,
            category: post.category,
            authorName: post.author,
            authorRole: post.authorRole,
            publishedIso: post.publishedIso,
            modifiedIso: post.modifiedIso,
            wordCount,
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />
      <Navbar />
      <main>
        <BlogPostContent post={post} />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
