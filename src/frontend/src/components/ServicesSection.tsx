import { useScrollReveal } from "@/hooks/useScrollReveal";
import { type PageType, SERVICES } from "@/types/index";
import { CheckCircle } from "lucide-react";

export function ServicesSection({
  navigateTo,
}: { navigateTo?: (page: PageType) => void }) {
  const handleScroll = () => {
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleLearnMore = (idx: number) => {
    if (idx === 0 && navigateTo) {
      navigateTo("bridalDetail");
    } else if (idx === 1 && navigateTo) {
      navigateTo("minimalDetail");
    } else if (idx === 2 && navigateTo) {
      navigateTo("eventsDetail");
    } else if (idx === 3 && navigateTo) {
      navigateTo("traditionalDetail");
    } else {
      handleScroll();
    }
  };

  const containerRef = useScrollReveal();

  return (
    <section
      id="services"
      className="py-20 bg-background"
      data-ocid="services.section"
    >
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        ref={containerRef}
      >
        {/* Header */}
        <div className="text-center mb-14 scroll-reveal">
          <span className="inline-block text-xs font-bold tracking-widest text-secondary uppercase mb-3">
            Our Premium Services
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Mehndi Artistry
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base">
            Expertly crafted henna art by Anil — transforming special moments
            with traditional and contemporary mehndi designs.
          </p>
          <div className="mt-4 mx-auto w-20 h-1 rounded-full bg-secondary" />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, idx) => (
            <div
              key={service.id}
              data-ocid={`services.item.${idx + 1}`}
              className="scroll-reveal group bg-card rounded-2xl overflow-hidden border border-primary/10 transition-smooth hover:-translate-y-1 hover:shadow-xl hover:border-primary/30"
              style={{ transitionDelay: `${idx * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>

              {/* Body */}
              <div className="p-5">
                <h3 className="font-display text-lg font-bold text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-1.5 mb-5">
                  {service.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs text-foreground/80"
                    >
                      <CheckCircle
                        size={14}
                        className="text-secondary mt-0.5 shrink-0"
                      />
                      {feat}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => handleLearnMore(idx)}
                  data-ocid={`services.learn_more.${idx + 1}`}
                  className="w-full text-center text-sm font-semibold text-primary border border-primary/40 rounded-lg py-2 transition-smooth hover:bg-primary hover:text-primary-foreground"
                >
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
