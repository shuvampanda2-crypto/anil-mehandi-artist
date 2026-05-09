import { useScrollReveal } from "@/hooks/useScrollReveal";

type PageType = "home" | "showcase" | "gallery";

interface ShowcasePageProps {
  navigateTo: (page: PageType) => void;
}

const SHOWCASE_IMAGES = [
  {
    src: "/assets/showcase/showcase-1.jpeg",
    alt: "Intricate Peacock Bridal Mehndi",
  },
  {
    src: "/assets/showcase/showcase-2.jpeg",
    alt: "Mandala Art Full Hand Design",
  },
  {
    src: "/assets/showcase/showcase-3.jpeg",
    alt: "Dark Lotus Peacock Heavy Coverage",
  },
  {
    src: "/assets/showcase/showcase-4.jpeg",
    alt: "Full Hand Bridal with Peacock Motifs",
  },
  {
    src: "/assets/showcase/showcase-5.jpeg",
    alt: "Customized Name and Date Design",
  },
  {
    src: "/assets/showcase/showcase-6.jpeg",
    alt: "Colorful Dulha-Dulhan Figures",
  },
];

export function ShowcasePage({ navigateTo }: ShowcasePageProps) {
  const heroRef = useScrollReveal();
  const gridRef = useScrollReveal();
  const ctaRef = useScrollReveal();

  return (
    <div className="min-h-screen bg-background pt-20" data-ocid="showcase.page">
      {/* Hero */}
      <section className="bg-card border-b border-primary/10 py-14 text-center px-4">
        <div className="max-w-3xl mx-auto scroll-reveal" ref={heroRef}>
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-widest uppercase mb-4">
            Portfolio
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Our Mehndi Showcase
          </h1>
          <div className="mx-auto w-20 h-1 rounded-full bg-secondary mb-5" />
          <p className="text-muted-foreground text-lg leading-relaxed">
            Explore our portfolio of beautiful mehndi designs and happy clients
          </p>
        </div>
      </section>

      {/* Photo Grid */}
      <section
        className="py-16 px-4 bg-background"
        data-ocid="showcase.grid_section"
      >
        <div className="max-w-5xl mx-auto scroll-reveal" ref={gridRef}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SHOWCASE_IMAGES.map((img, i) => (
              <div
                key={img.src}
                className="group overflow-hidden rounded-2xl shadow-md border border-primary/10"
                data-ocid={`showcase.item.${i + 1}`}
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className="overflow-hidden aspect-square">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore CTA */}
      <section
        className="py-16 px-4 text-center bg-card border-t border-primary/10"
        data-ocid="showcase.gallery_cta"
      >
        <div className="max-w-xl mx-auto scroll-reveal" ref={ctaRef}>
          <p className="text-muted-foreground mb-2 text-sm font-medium uppercase tracking-widest">
            Ready to see more?
          </p>
          <h2 className="font-display text-3xl font-bold text-foreground mb-6">
            Browse the Full Collection
          </h2>
          <button
            type="button"
            onClick={() => navigateTo("gallery")}
            data-ocid="showcase.view_gallery_button"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-base shadow-lg hover:opacity-90 hover:shadow-xl transition-all duration-200"
          >
            <span>Explore Full Portfolio</span>
            <span className="text-xl">→</span>
          </button>
        </div>
      </section>
    </div>
  );
}
