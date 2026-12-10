import { Navbar } from "../components/Navbar/Navbar";
import { Hero } from "../components/Hero/Hero";
import { LogoStrip } from "../components/LogoStrip/LogoStrip";
import { BankConfidenceSection } from "../components/BankConfidenceSection/BankConfidenceSection";
import { StackedFeatureCards } from "../components/StackedFeatureCards/StackedFeatureCards";
import { MediaPlaceholder } from "../components/MediaPlaceholder/MediaPlaceholder";
import { CTABanner } from "../components/CTABanner/CTABanner";
import { PaymentsFeatureSection } from "../components/PaymentsFeatureSection/PaymentsFeatureSection";
import { PricingSection } from "../components/PricingSection/PricingSection";
import { TestimonialsSection } from "../components/TestimonialsSection/TestimonialsSection";
import { FAQSection } from "../components/FAQSection/FAQSection";
import { FinalCTASection } from "../components/FinalCTASection/FinalCTASection";
import { CardStrip } from "../components/CardStrip/CardStrip";
import { Footer } from "../components/Footer/Footer";
import { BalanceCard, PensionDonutCard } from "../components/dashboard-cards";
import { DevLabelsProvider, SectionMarker } from "../components/dev/SectionMarker";
import { ThemeProvider } from "../components/theme/ThemeProvider";

export function Home() {
  return (
    <ThemeProvider>
      <DevLabelsProvider>
        <div className="w-full">
        <SectionMarker name="Navbar">
          <Navbar brand="Brandmark" />
        </SectionMarker>
        <SectionMarker name="Hero">
          <Hero />
        </SectionMarker>

        <SectionMarker name="LogoStrip">
          <LogoStrip />
        </SectionMarker>

        <SectionMarker name="BankConfidenceSection">
          <BankConfidenceSection />
        </SectionMarker>

        <SectionMarker name="StackedFeatureCards">
          <StackedFeatureCards
            className="pb-24"
            cards={[
              {
                title: "View Weekly Transaction Dynamics",
                description:
                  "Get a clear snapshot of how your transactions trend each week, helping you spot patterns, track growth, and make smarter financial decisions.",
                media: <MediaPlaceholder tone="amber" />,
                decoration: <BalanceCard amount={15437} />,
              },
              {
                title: "Highlight The Key Elements",
                description:
                  "Set up a checking account for each spending category. Automate fund allocations to ensure smooth business operations.",
                media: <MediaPlaceholder tone="coral" />,
              },
              {
                title: "Grow With Confidence",
                description: "Track every account's growth in one place, from everyday spending to long-term savings.",
                media: <MediaPlaceholder tone="violet" />,
                decoration: <PensionDonutCard />,
              },
            ]}
          />
        </SectionMarker>

        <SectionMarker name="CTABanner">
          <CTABanner className="mx-auto my-10 max-w-7xl px-4" />
        </SectionMarker>

        <SectionMarker name="PaymentsFeatureSection">
          <PaymentsFeatureSection />
        </SectionMarker>

        <SectionMarker name="PricingSection">
          <PricingSection />
        </SectionMarker>

        <SectionMarker name="TestimonialsSection">
          <TestimonialsSection />
        </SectionMarker>

        <SectionMarker name="FAQSection">
          <FAQSection />
        </SectionMarker>

        <SectionMarker name="FinalCTASection">
          <FinalCTASection />
        </SectionMarker>

        <SectionMarker name="CardStrip">
          <CardStrip />
        </SectionMarker>

        <SectionMarker name="Footer">
          <Footer />
        </SectionMarker>
        </div>
      </DevLabelsProvider>
    </ThemeProvider>
  );
}
