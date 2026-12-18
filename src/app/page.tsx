import { Hero } from "@/components/hero";
import { SiteHeader } from "@/components/site-header";
import { PlatformStrip } from "@/components/platform-strip";
import { FeaturesSection } from "@/components/features-section";
import { HowItWorks } from "@/components/how-it-works";
import { AudienceSections } from "@/components/audience-sections";
import { PricingPreview } from "@/components/pricing-preview";
import { CtaBanner } from "@/components/cta-banner";
import { FaqSection } from "@/components/faq-section";
import { ContactSection } from "@/components/contact-section";
import { SiteFooter } from "@/components/site-footer";



export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <PlatformStrip />
        <FeaturesSection />
        <HowItWorks />
        <AudienceSections />
        <PricingPreview />
        <FaqSection />
        <ContactSection />
        <CtaBanner />
      </main>
      <SiteFooter />
    </>
  );
}