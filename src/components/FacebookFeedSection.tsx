import { useEffect, useRef, useState } from "react";

const FacebookFeedSection = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (visible && (window as any).FB) {
      (window as any).FB.XFBML.parse();
    }
  }, [visible]);

  useEffect(() => {
    // Load Facebook SDK
    if (document.getElementById("facebook-jssdk")) return;
    const script = document.createElement("script");
    script.id = "facebook-jssdk";
    script.src = "https://connect.facebook.net/es_LA/sdk.js#xfbml=1&version=v21.0";
    script.async = true;
    script.defer = true;
    script.crossOrigin = "anonymous";
    document.body.appendChild(script);
  }, []);

  return (
    <section className="relative w-full section-minimal py-20 sm:py-32">
      <div
        ref={ref}
        className={`max-w-2xl mx-auto px-6 text-center transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <h2
          className="text-minimal text-2xl sm:text-3xl tracking-[0.2em] mb-4"
          style={{ color: "hsl(var(--minimal-fg))", fontWeight: 300 }}
        >
          SÍGUENOS
        </h2>
        <div
          className="w-10 h-px mx-auto mb-12"
          style={{ backgroundColor: "hsl(var(--minimal-fg) / 0.15)" }}
        />

        <div className="flex justify-center">
          <div
            className="fb-page"
            data-href="https://www.facebook.com/PaintItBlack.Tattoo.Studio/"
            data-tabs="timeline"
            data-width="500"
            data-height="700"
            data-small-header="true"
            data-adapt-container-width="true"
            data-hide-cover="false"
            data-show-facepile="false"
          >
            <blockquote
              cite="https://www.facebook.com/PaintItBlack.Tattoo.Studio/"
              className="fb-xfbml-parse-ignore"
            >
              <a
                href="https://www.facebook.com/PaintItBlack.Tattoo.Studio/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-minimal text-sm tracking-[0.15em] hover:opacity-70 transition-opacity"
                style={{ color: "hsl(var(--minimal-muted))" }}
              >
                Paint It Black Tattoo Studio
              </a>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FacebookFeedSection;
