import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { BackToTop } from "@/components/ui/BackToTop";
import { PortfolioPageContent } from "./PortfolioPageContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "@/lib/seo";

const PAGE_DESCRIPTION =
  "Explore verified client results and case studies from Think Hawks—including unedited Shopify dashboard sales (Rs 692,413 in 11 days) and full-funnel digital campaigns.";

export const metadata: Metadata = buildPageMetadata({
  title: "Portfolio & Case Studies — Verified Client Results",
  description: PAGE_DESCRIPTION,
  path: "/portfolio",
  keywords: [
    "Think Hawks portfolio",
    "Shopify case study Pakistan",
    "digital marketing results Lahore",
    "e-commerce case studies",
  ],
});

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            path: "/portfolio",
            name: "Think Hawks Portfolio & Case Studies",
            description: PAGE_DESCRIPTION,
            type: "CollectionPage",
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Portfolio", path: "/portfolio" },
          ]),
        ]}
      />
      <Navbar />
      <main>
        <PortfolioPageContent />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
