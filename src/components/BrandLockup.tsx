import { useEffect, useRef, useState } from "react";
import { Phone, MapPin, Facebook, Instagram, MessageCircle } from "lucide-react";

const BrandLockup = () => {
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
    <section className="relative min-h-screen w-full section-minimal flex items-center justify-center">
      <div ref={ref} className="px-6 py-20 text-center max-w-lg mx-auto">
        {/* Brand name */}
        <div
          className={`transition-all duration-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h2
            className="text-brutal text-5xl sm:text-7xl md:text-8xl leading-[0.85]"
            style={{ color: "hsl(var(--minimal-fg))" }}
          >
            PAINT IT
          </h2>
          <h2
            className="text-brutal text-5xl sm:text-7xl md:text-8xl leading-[0.85] mt-1"
            style={{ color: "hsl(var(--minimal-fg))" }}
          >
            BLACK
          </h2>
        </div>

        <div
          className={`mt-6 transition-all duration-1000 delay-300 ${
            visible ? "opacity-100" : "opacity-0"
          }`}
        >
          <p
            className="text-minimal text-sm tracking-[0.4em]"
            style={{ color: "hsl(var(--minimal-muted))" }}
          >
            TATTOO STUDIO
          </p>
        </div>

        {/* Divider */}
        <div
          className={`my-12 transition-all duration-1000 delay-500 ${
            visible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="w-10 h-px mx-auto"
            style={{ backgroundColor: "hsl(var(--minimal-fg) / 0.15)" }}
          />
        </div>

        {/* Address */}
        <div
          className={`flex flex-col items-center gap-4 transition-all duration-1000 delay-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <a
            href="https://maps.google.com/?q=Damian+Carmona+1145,+Col+San+Martin,+Guadalajara"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:opacity-70 transition-opacity"
            style={{ color: "hsl(var(--minimal-muted))" }}
          >
            <MapPin size={14} strokeWidth={1} />
            <p className="text-minimal text-xs tracking-[0.15em]">
              C. Damián Carmona 1145, Guadalajara
            </p>
          </a>

          <div className="flex items-center gap-2" style={{ color: "hsl(var(--minimal-muted))" }}>
            <Phone size={14} strokeWidth={1} />
            <p className="text-minimal text-xs tracking-[0.15em]">
              33 5127 4426
            </p>
          </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center justify-center gap-6 mt-6">
            <a
              href="https://www.facebook.com/PaintItBlack.Tattoo.Studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-70 transition-opacity"
              style={{ color: "hsl(var(--minimal-muted))" }}
              aria-label="Facebook"
            >
              <Facebook size={18} strokeWidth={1} />
            </a>
            <a
              href="https://www.instagram.com/paintitblack.tattoo.studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-70 transition-opacity"
              style={{ color: "hsl(var(--minimal-muted))" }}
              aria-label="Instagram"
            >
              <Instagram size={18} strokeWidth={1} />
            </a>
            <a
              href="https://wa.me/523351274426?text=Hola%2C%20quiero%20agendar%20una%20cita"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-70 transition-opacity"
              style={{ color: "hsl(var(--minimal-muted))" }}
              aria-label="WhatsApp"
            >
              <MessageCircle size={18} strokeWidth={1} />
            </a>
          </div>

        {/* CTA */}
        <div
          className={`mt-14 transition-all duration-1000 delay-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <a
            href="https://wa.me/523351274426?text=Hola%2C%20quiero%20agendar%20una%20cita"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border px-10 py-4 text-minimal text-xs tracking-[0.3em] transition-all duration-300 hover:bg-[hsl(var(--minimal-fg))] hover:text-[hsl(var(--minimal-bg))]"
            style={{
              color: "hsl(var(--minimal-fg))",
              borderColor: "hsl(var(--minimal-fg) / 0.3)",
            }}
          >
            AGENDAR CITA
          </a>
        </div>

        {/* Footer */}
        <div
          className={`mt-20 transition-all duration-1000 delay-[1200ms] ${
            visible ? "opacity-100" : "opacity-0"
          }`}
        >
          <p
            className="text-minimal text-[10px] tracking-[0.3em]"
            style={{ color: "hsl(var(--minimal-fg) / 0.25)" }}
          >
            © 2026 PAINT IT BLACK TATTOO STUDIO
          </p>
        </div>
      </div>
    </section>
  );
};

export default BrandLockup;
