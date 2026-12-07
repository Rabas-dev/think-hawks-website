import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { BackToTop } from "@/components/ui/BackToTop";
import { EcommercePageContent } from "./EcommercePageContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildPageMetadata, serviceJsonLd, webPageJsonLd } from "@/lib/seo";

const PAGE_DESCRIPTION =
  "Pakistan's e-commerce growth agency. We build, manage, and scale Shopify stores plus Amazon, eBay, and Etsy accounts—from JazzCash & EasyPaisa integration to cross-border Stripe sales.";

export const metadata: Metadata = buildPageMetadata({
  title: "Shopify, Amazon, eBay & Etsy Growth Agency",
  description: PAGE_DESCRIPTION,
  path: "/ecommerce",
  keywords: [
    "Shopify development Pakistan",
    "Amazon seller services Pakistan",
    "eBay account management Pakistan",
    "Etsy shop setup Pakistan",
    "e-commerce agency Pakistan",
    "Shopify experts Lahore",
    "marketplace management Pakistan",
    "JazzCash Shopify integration",
  ],
});

export default function EcommercePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            path: "/ecommerce",
            name: "E-commerce Growth Solutions — Shopify, Amazon, eBay & Etsy",
            description: PAGE_DESCRIPTION,
          }),
          serviceJsonLd({
            id: "ecommerce-growth",
            title: "E-commerce Growth Solutions (Shopify, Amazon, eBay & Etsy)",
            description: PAGE_DESCRIPTION,
            category: "E-commerce",
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "E-commerce Solutions", path: "/ecommerce" },
          ]),
        ]}
      />
      <Navbar />
      <main>
        <EcommercePageContent />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
