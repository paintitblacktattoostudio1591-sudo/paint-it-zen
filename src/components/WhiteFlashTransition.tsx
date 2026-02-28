import { useEffect, useRef, useState } from "react";

const WhiteFlashTransition = () => {
  const [flash, setFlash] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFlash(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative h-[50vh] w-full overflow-hidden">
      {/* Gradient transition from black to white */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-foreground/5 to-[hsl(var(--minimal-bg))]" />

      {/* Flash overlay */}
      {flash && (
        <div className="absolute inset-0 bg-foreground white-flash pointer-events-none z-10" />
      )}

      {/* Center line */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={`h-px bg-foreground/20 transition-all duration-1000 ${
            flash ? "w-full" : "w-0"
          }`}
        />
      </div>
    </div>
  );
};

export default WhiteFlashTransition;
