import { useEffect, useRef, useState } from "react";
import tattooHero from "@/assets/tattoo-hero.webp";

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden section-brutalist grain-overlay"
    >
      {/* Background image as hero "video" */}
      <div className="absolute inset-0 z-0">
        <img
          src={tattooHero}
          alt="Tattoo artist at work"
          className="h-full w-full object-cover opacity-60 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background" />
      </div>

      {/* Scanline overlay */}
      <div className="absolute inset-0 z-[2] scanline pointer-events-none" />

      {/* Content */}
      <div className="relative z-[3] flex h-full flex-col items-center justify-center px-6">
        <div
          className={`transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h1 className="text-brutal text-center text-6xl sm:text-8xl md:text-9xl text-foreground mb-2">
            PAINT IT
          </h1>
          <h1 className="text-brutal text-center text-6xl sm:text-8xl md:text-9xl text-foreground">
            BLACK
          </h1>
        </div>

        <div
          className={`mt-8 transition-all duration-1000 delay-500 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <p className="text-minimal text-sm sm:text-base text-muted-foreground tracking-[0.3em] text-center">
            TATTOO STUDIO
          </p>
        </div>

        {/* Scroll indicator */}
        <div
          className={`absolute bottom-12 transition-all duration-1000 delay-1000 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-minimal text-[10px] text-muted-foreground tracking-[0.4em]">
              SCROLL
            </span>
            <div className="w-px h-10 bg-gradient-to-b from-foreground/50 to-transparent animate-flicker" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
