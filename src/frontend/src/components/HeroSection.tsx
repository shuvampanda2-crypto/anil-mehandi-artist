import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

const slides = [
  {
    image: "/assets/hero/hero-slide-1.png",
    badge: "QUALITY & EXPERIENCE",
    heading: "Professional\nHenna Artistry",
    sub: "Traditional mehndi craftsmanship reimagined for the modern celebration.",
  },
  {
    image: "/assets/hero/hero-slide-2.png",
    badge: "WEDDINGS & EVENTS",
    heading: "Transforming\nSpecial Moments",
    sub: "Expert henna art for brides, families and celebrations of every scale.",
  },
  {
    image: "/assets/hero/hero-slide-3.png",
    badge: "TRADITIONAL ARTISTRY",
    heading: "Heritage\nDesigns & Craft",
    sub: "Timeless patterns passed through generations, crafted with pride.",
  },
  {
    image: "/assets/hero/hero-slide-4.png",
    badge: "CRAFTED WITH CARE",
    heading: "Artistry\nIn Every Stroke",
    sub: "Beautiful mehendi designs for every occasion and celebration.",
  },
];

export function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setCurrent((c) => (c + 1) % slides.length),
      5000,
    );
    return () => clearInterval(t);
  }, []);

  const handleScroll = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative h-screen min-h-[600px] flex items-center overflow-hidden"
      data-ocid="hero.section"
    >
      {/* Background Slides */}
      {slides.map((slide, i) => (
        <div
          key={slide.badge}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.heading.replace("\n", " ")}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/20" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-1.5 mb-5 text-xs font-bold tracking-widest text-secondary border border-secondary/60 rounded-full bg-secondary/10 backdrop-blur-sm">
            {slides[current].badge}
          </span>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-6 whitespace-pre-line">
            {slides[current].heading}
          </h1>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-lg">
            {slides[current].sub}
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => handleScroll("booking")}
              data-ocid="hero.book_button"
              className="px-7 py-3 bg-primary text-primary-foreground font-semibold rounded-lg transition-smooth hover:opacity-90 hover:shadow-lg hover:-translate-y-0.5 text-base"
            >
              Book Mehndi
            </button>
            <button
              type="button"
              onClick={() => handleScroll("services")}
              data-ocid="hero.services_button"
              className="px-7 py-3 border-2 border-primary-foreground/70 text-primary-foreground font-semibold rounded-lg transition-smooth hover:bg-primary-foreground/10 text-base"
            >
              View Services
            </button>
          </div>
        </div>
      </div>

      {/* Prev / Next */}
      <button
        type="button"
        onClick={() =>
          setCurrent((c) => (c - 1 + slides.length) % slides.length)
        }
        aria-label="Previous slide"
        data-ocid="hero.prev_button"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-black/30 text-white border border-white/20 backdrop-blur-sm transition-smooth hover:bg-black/50"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        type="button"
        onClick={() => setCurrent((c) => (c + 1) % slides.length)}
        aria-label="Next slide"
        data-ocid="hero.next_button"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-black/30 text-white border border-white/20 backdrop-blur-sm transition-smooth hover:bg-black/50"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {slides.map((slide, i) => (
          <button
            key={`slide-dot-${slide.badge}`}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setCurrent(i)}
            className={`rounded-full transition-smooth ${
              i === current
                ? "w-6 h-2.5 bg-secondary"
                : "w-2.5 h-2.5 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
