import { HeroSection } from "@/components/home/HeroSection";
import { TrustStrip } from "@/components/home/TrustStrip";
import { EditorialCampaignSection } from "@/components/home/EditorialCampaignSection";
import { CategoryExplorerSection } from "@/components/home/CategoryExplorerSection";
import { FeaturedCollectionSection } from "@/components/home/FeaturedCollectionSection";
import { MainOfferSection } from "@/components/home/MainOfferSection";
import { AudiobookBonusSection } from "@/components/home/AudiobookBonusSection";
import { WhoIsItForSection } from "@/components/home/WhoIsItForSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { ValueComparisonSection } from "@/components/home/ValueComparisonSection";
import { ReaderFeedbackSection } from "@/components/home/ReaderFeedbackSection";
import { ReadingJourneySection } from "@/components/home/ReadingJourneySection";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <EditorialCampaignSection />
      <CategoryExplorerSection />
      <FeaturedCollectionSection />
      <MainOfferSection />
      <AudiobookBonusSection />
      <WhoIsItForSection />
      <HowItWorksSection />
      <ValueComparisonSection />
      <ReaderFeedbackSection />
      <ReadingJourneySection />
      <FaqSection limit={8} />
      <FinalCtaSection />
    </>
  );
}
