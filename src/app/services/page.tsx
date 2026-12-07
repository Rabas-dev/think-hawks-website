import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { BackToTop } from "@/components/ui/BackToTop";
import { ServicesPageContent } from "./ServicesPageContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { services } from "@/lib/data";
import {
  breadcrumbJsonLd,
  buildPageMetadata,
  servicesItemListJsonLd,
  webPageJsonLd,
} from "@/lib/seo";

const PAGE_DESCRIPTION =
  "Explore 16 specialized digital services from Think Hawks: Technical SEO, AI Search Optimization, Social Media, Google & Meta Ads, Next.js Web Development, Branding, and Shopify Growth.";

export const metadata: Metadata = buildPageMetadata({
  title: "Digital Marketing, SEO & Web Development Services",
  description: PAGE_DESCRIPTION,
  path: "/services",
  keywords: [
    "digital marketing services Lahore",
    "SEO services Pakistan",
    "Google Ads agency Pakistan",
    "website development Lahore",
    "Shopify development services",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            path: "/services",
            name: "Think Hawks Digital Marketing & Web Development Services",
            description: PAGE_DESCRIPTION,
            type: "CollectionPage",
          }),
          servicesItemListJsonLd(services),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ]}
      />
      <Navbar />
      <main>
        <ServicesPageContent />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
