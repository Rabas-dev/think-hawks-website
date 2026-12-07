import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AboutPageContent } from "./AboutPageContent";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { BackToTop } from "@/components/ui/BackToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "@/lib/seo";

const PAGE_DESCRIPTION =
  "Learn about Think Hawks — a Lahore-based digital marketing and e-commerce growth agency founded in 2024, serving 50+ businesses in Pakistan, the UK, US, Canada, UAE, and Australia.";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us — Digital Marketing Agency in Lahore",
  description: PAGE_DESCRIPTION,
  path: "/about",
  keywords: [
    "about Think Hawks",
    "digital marketing agency Lahore",
    "Think Hawks team",
    "e-commerce agency Pakistan",
  ],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            path: "/about",
            name: "About Think Hawks",
            description: PAGE_DESCRIPTION,
            type: "AboutPage",
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />
      <Navbar />
      <main>
        <AboutPageContent />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
