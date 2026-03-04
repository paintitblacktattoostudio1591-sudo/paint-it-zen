import HeroSection from "@/components/HeroSection";
import BrutalistSection from "@/components/BrutalistSection";
import WhiteFlashTransition from "@/components/WhiteFlashTransition";
import MinimalSection from "@/components/MinimalSection";
import FacebookFeedSection from "@/components/FacebookFeedSection";
import BrandLockup from "@/components/BrandLockup";
import TattooAdvisorChat from "@/components/TattooAdvisorChat";

const Index = () => {
  return (
    <main className="w-full overflow-x-hidden">
      <HeroSection />
      <BrutalistSection />
      <WhiteFlashTransition />
      <MinimalSection />
      <FacebookFeedSection />
      <BrandLockup />
      <TattooAdvisorChat />
    </main>
  );
};

export default Index;
