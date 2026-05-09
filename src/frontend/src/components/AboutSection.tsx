import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Award, Heart, MapPin, Phone, Star, Users } from "lucide-react";

const stats = [
  { icon: Users, value: "2000+", label: "Happy Clients" },
  { icon: Award, value: "10+", label: "Years Experience" },
  { icon: Star, value: "500+", label: "Bridal Designs" },
  { icon: Heart, value: "50+", label: "Cities Served" },
];

export function AboutSection() {
  const containerRef = useScrollReveal();

  return (
    <section
      id="about"
      className="py-20 bg-background"
      data-ocid="about.section"
    >
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        ref={containerRef}
      >
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Artist Photo */}
          <div className="relative flex justify-center scroll-reveal">
            <div className="relative w-80 h-96">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-secondary/30 to-primary/20" />
              <img
                src="/assets/anil-artist.jpg"
                alt="Anil Mehndi Artist"
                className="relative w-full h-full object-cover rounded-2xl shadow-2xl"
              />
              {/* Decorative badge */}
              <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground rounded-2xl px-5 py-4 shadow-xl">
                <p className="font-display text-3xl font-bold leading-none">
                  10+
                </p>
                <p className="text-xs font-semibold tracking-wide opacity-90 mt-1">
                  Years of\nExpertise
                </p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="scroll-reveal" style={{ transitionDelay: "0.15s" }}>
            <span className="inline-block text-xs font-bold tracking-widest text-secondary uppercase mb-3">
              About the Artist
            </span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-5">
              About Anil
            </h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              With over a decade of experience in the art of mehndi, Anil has
              established himself as one of the most sought-after henna artists
              in the region. Trained in classical Indian mehendi traditions, his
              work seamlessly blends heritage with modern aesthetics.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Anil's passion for the craft goes beyond mere application — he
              treats every design as a canvas for storytelling, imbuing each
              piece with cultural significance and personal artistry. His work
              has graced hundreds of bridal ceremonies across India and abroad.
            </p>

            {/* Contact Info */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <a
                href="tel:+919776456382"
                data-ocid="about.phone_link"
                className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-secondary transition-smooth"
              >
                <Phone size={16} className="text-secondary shrink-0" />
                +91 9776456382
              </a>
              <span className="hidden sm:inline text-muted-foreground/30">
                |
              </span>
              <p className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin size={16} className="text-secondary mt-0.5 shrink-0" />
                BMC Keshari Mall, 2nd St, Unit-2, Ashok Nagar, Bhubaneswar,
                Odisha 751009
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="scroll-reveal bg-card rounded-xl p-4 text-center border border-primary/10"
                  style={{ transitionDelay: `${0.25 + i * 0.1}s` }}
                >
                  <stat.icon
                    size={22}
                    className="text-secondary mx-auto mb-2"
                  />
                  <p className="font-display text-2xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
