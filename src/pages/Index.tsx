import HeroSection from "@/components/HeroSection";
import BrutalistSection from "@/components/BrutalistSection";
import WhiteFlashTransition from "@/components/WhiteFlashTransition";
import MinimalSection from "@/components/MinimalSection";
import BrandLockup from "@/components/BrandLockup";

const Index = () => {
  return (
    <main className="w-full overflow-x-hidden">
      <HeroSection />
      <BrutalistSection />
      <WhiteFlashTransition />
      <MinimalSection />
      <BrandLockup />
    </main>
  );
};

export default Index;
