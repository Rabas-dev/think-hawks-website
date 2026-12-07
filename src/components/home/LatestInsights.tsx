import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { blogPosts } from "@/lib/data";

export function LatestInsights() {
  const featuredPosts = [blogPosts[0], blogPosts[6], blogPosts[4]].filter(Boolean);

  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wide mb-4 bg-primary/10 text-primary">
              Insights &amp; Guides
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#222222] leading-tight tracking-tight">
              Practical Playbooks From Our <span className="text-primary">Growth Team</span>
            </h2>
            <p className="mt-3 text-[#666666] leading-relaxed">
              In-depth guides on technical SEO, AI search visibility, paid advertising, and Shopify e-commerce in Pakistan.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:underline flex-shrink-0"
          >
            Read All Articles
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group bg-[#F8FAF8] rounded-xl p-6 border border-gray-100 hover:bg-white hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-[#666666]">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {post.readTime}
                </span>
              </div>
              <h3 className="font-heading font-bold text-[#222222] text-lg leading-snug mb-2 group-hover:text-primary transition-colors">
                {post.title}
              </h3>
              <p className="text-sm text-[#666666] leading-relaxed flex-1 mb-5">
                {post.excerpt}
              </p>
              <div className="flex items-center justify-between text-xs text-[#666666] pt-4 border-t border-gray-200/70">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  {post.modifiedDate}
                </span>
                <span className="text-primary font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read guide
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
