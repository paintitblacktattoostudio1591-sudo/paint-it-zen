import { useEffect, useRef, useState } from "react";
import minimalStudio from "@/assets/minimal-studio.webp";

const MinimalSection = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative min-h-screen w-full section-minimal flex items-center justify-center overflow-hidden">
      {/* Subtle background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={minimalStudio}
          alt=""
          className="h-full w-full object-cover opacity-10"
        />
      </div>

      <div ref={ref} className="relative z-10 px-6 py-32 text-center max-w-2xl mx-auto">
        <div className="flex flex-col items-center gap-12">
        {[
            { word: "Precisión.", href: null },
            { word: "Diseño.", href: null },
            { word: "Arte.", href: "https://www.instagram.com/paintitblack_tattoo_studio/" },
          ].map(({ word, href }, i) => {
            const content = (
              <h2
                key={word}
                className={`text-minimal text-4xl sm:text-6xl md:text-7xl transition-all ease-out ${
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                } ${href ? "cursor-pointer hover:opacity-70 transition-opacity" : ""}`}
                style={{
                  color: "hsl(var(--minimal-fg))",
                  transitionDuration: "1s",
                  transitionDelay: `${i * 300}ms`,
                  fontWeight: 300,
                }}
              >
                {word}
              </h2>
            );
            return href ? (
              <a key={word} href={href} target="_blank" rel="noopener noreferrer">
                {content}
              </a>
            ) : (
              content
            );
          })}
        </div>

        <div
          className={`mt-20 transition-all duration-1000 delay-1000 ${
            visible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="w-16 h-px mx-auto"
            style={{ backgroundColor: "hsl(var(--minimal-fg) / 0.2)" }}
          />
        </div>
      </div>
    </section>
  );
};

export default MinimalSection;
