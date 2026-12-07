import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { BackToTop } from "@/components/ui/BackToTop";
import { ContactPageContent } from "./ContactPageContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "@/lib/seo";

const PAGE_DESCRIPTION =
  "Book a free digital marketing or Shopify e-commerce consultation with Think Hawks. Visit us at Al Hafeez Shopping Mall, Gulberg III, Lahore or connect globally via Zoom and WhatsApp.";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us — Get a Free Marketing Consultation",
  description: PAGE_DESCRIPTION,
  path: "/contact",
  keywords: [
    "contact Think Hawks",
    "digital marketing consultation Lahore",
    "Shopify consultation Pakistan",
    "Al Hafeez Shopping Mall Gulberg Lahore",
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            path: "/contact",
            name: "Contact Think Hawks",
            description: PAGE_DESCRIPTION,
            type: "ContactPage",
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
      <Navbar />
      <main>
        <ContactPageContent />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
