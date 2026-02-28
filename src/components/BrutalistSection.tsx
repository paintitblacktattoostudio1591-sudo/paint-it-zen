import { useEffect, useRef, useState } from "react";
import concreteTexture from "@/assets/concrete-texture.webp";

const BrutalistSection = () => {
  const [visible1, setVisible1] = useState(false);
  const [visible2, setVisible2] = useState(false);
  const ref1 = useRef<HTMLDivElement>(null);
  const ref2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === ref1.current && entry.isIntersecting) setVisible1(true);
          if (entry.target === ref2.current && entry.isIntersecting) setVisible2(true);
        });
      },
      { threshold: 0.4 }
    );

    if (ref1.current) observer.observe(ref1.current);
    if (ref2.current) observer.observe(ref2.current);

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* NO ES MODA */}
      <section className="relative min-h-screen w-full overflow-hidden section-brutalist grain-overlay flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src={concreteTexture}
            alt=""
            className="h-full w-full object-cover opacity-30"
          />
        </div>
        <div className="absolute inset-0 z-[2] scanline pointer-events-none" />

        <div ref={ref1} className="relative z-[3] px-6 text-center">
          <p
            className={`text-minimal text-xs text-muted-foreground tracking-[0.5em] mb-6 transition-all duration-700 ${
              visible1 ? "opacity-100" : "opacity-0"
            }`}
          >
            CONCEPTO 01
          </p>
          <h2
            className={`text-brutal text-7xl sm:text-9xl md:text-[12rem] text-foreground transition-all duration-1000 ${
              visible1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            NO ES
          </h2>
          <h2
            className={`text-brutal text-7xl sm:text-9xl md:text-[12rem] text-foreground transition-all duration-1000 delay-300 ${
              visible1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            MODA.
          </h2>
        </div>
      </section>

      {/* ES IDENTIDAD */}
      <section className="relative min-h-screen w-full overflow-hidden section-brutalist grain-overlay flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src={concreteTexture}
            alt=""
            className="h-full w-full object-cover opacity-20 scale-x-[-1]"
          />
        </div>
        <div className="absolute inset-0 z-[2] scanline pointer-events-none" />

        <div ref={ref2} className="relative z-[3] px-6 text-center">
          <p
            className={`text-minimal text-xs text-muted-foreground tracking-[0.5em] mb-6 transition-all duration-700 ${
              visible2 ? "opacity-100" : "opacity-0"
            }`}
          >
            CONCEPTO 02
          </p>
          <h2
            className={`text-brutal text-7xl sm:text-9xl md:text-[12rem] text-foreground transition-all duration-1000 ${
              visible2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            ES
          </h2>
          <h2
            className={`text-brutal text-7xl sm:text-9xl md:text-[12rem] text-foreground transition-all duration-1000 delay-300 ${
              visible2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            IDENTIDAD.
          </h2>
        </div>
      </section>
    </>
  );
};

export default BrutalistSection;
