import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { BackToTop } from "@/components/ui/BackToTop";
import { AcademyPageContent } from "./AcademyPageContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { academyTracks } from "@/lib/data";
import { academyCoursesJsonLd, breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "@/lib/seo";

const PAGE_DESCRIPTION =
  "Practical 8-week e-commerce training in Pakistan. Separate hands-on programs for Shopify Mastery, Amazon FBA, eBay Seller, and Etsy Shop—live online and in Lahore with mentorship and certification.";

export const metadata: Metadata = buildPageMetadata({
  title: "Think Hawks Academy — Shopify, Amazon, eBay & Etsy Courses",
  description: PAGE_DESCRIPTION,
  path: "/academy",
  keywords: [
    "Shopify course Pakistan",
    "Amazon FBA training Lahore",
    "eBay course Pakistan",
    "Etsy course Pakistan",
    "e-commerce training Lahore",
    "Think Hawks Academy",
  ],
});

export default function AcademyPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            path: "/academy",
            name: "Think Hawks Academy — E-commerce Courses",
            description: PAGE_DESCRIPTION,
          }),
          academyCoursesJsonLd(academyTracks),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Academy", path: "/academy" },
          ]),
        ]}
      />
      <Navbar />
      <main>
        <AcademyPageContent />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
