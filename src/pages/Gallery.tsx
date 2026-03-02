import { useState } from "react";
import { Link } from "react-router-dom";
import { X, ArrowLeft } from "lucide-react";

const images = [
  { src: "/gallery/pantera-negra.jpg", alt: "Pantera negra realista" },
  { src: "/gallery/signo-zodiacal.jpg", alt: "Signo zodiacal minimalista" },
  { src: "/gallery/fenix-bosque-1.jpg", alt: "Fénix con bosque de pinos" },
  { src: "/gallery/fenix-bosque-2.jpg", alt: "Fénix con bosque detalle" },
  { src: "/gallery/bosque-pinos.jpg", alt: "Bosque de pinos blackwork" },
  { src: "/gallery/helecho-1.jpg", alt: "Helecho botánico vista 1" },
  { src: "/gallery/helecho-2.jpg", alt: "Helecho botánico vista 2" },
  { src: "/gallery/helecho-3.jpg", alt: "Helecho botánico vista 3" },
  { src: "/gallery/helecho-4.jpg", alt: "Helecho botánico vista 4" },
  { src: "/gallery/hunab-ku.jpg", alt: "Hunab Ku símbolo maya" },
  { src: "/gallery/selfcare-corazon.jpg", alt: "Self care con corazón y alambre de púas" },
  { src: "/gallery/self.jpg", alt: "Self lettering rojo y negro" },
  { src: "/gallery/care.jpg", alt: "Care lettering rojo y negro" },
  { src: "/gallery/corazon.jpg", alt: "Corazón con alambre de púas" },
  { src: "/gallery/cherry2.jpg", alt: "Cerezas fineline" },
  { src: "/gallery/maguey.jpg", alt: "Maguey con número G-1106" },
];

const Gallery = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm tracking-widest uppercase"
          >
            <ArrowLeft size={16} />
            Volver
          </Link>
          <h1
            className="text-sm tracking-[0.3em] uppercase"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Galería
          </h1>
          <div className="w-16" />
        </div>
      </header>

      {/* Grid */}
      <div className="pt-24 pb-16 px-4 max-w-6xl mx-auto">
        <h2
          className="text-3xl sm:text-5xl font-light text-center mb-12 tracking-tight"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Nuestros Trabajos
        </h2>
        <div className="columns-2 md:columns-3 gap-3 space-y-3">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className="block w-full overflow-hidden rounded-sm group cursor-pointer break-inside-avoid"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105 group-hover:brightness-110"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <button
            className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
            onClick={() => setSelected(null)}
          >
            <X size={28} />
          </button>
          <img
            src={images[selected].src}
            alt={images[selected].alt}
            className="max-h-[90vh] max-w-full object-contain rounded"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
};

export default Gallery;
