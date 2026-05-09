import { useScrollReveal } from "@/hooks/useScrollReveal";
import type { PageType } from "@/types/index";
import { ArrowLeft, Sparkles } from "lucide-react";
import { useState } from "react";

interface EventsTab {
  id: string;
  tabLabel: string;
  subtitle: string;
  description: string;
  features: string[];
  imagePlaceholder: string;
  images?: { src: string; alt: string }[];
}

const EVENTS_TABS: EventsTab[] = [
  {
    id: "engagement",
    tabLabel: "Engagement Mehndi",
    subtitle: "Engagement Ceremony",
    description:
      "Elegant and semi-heavy designs perfect for ring ceremonies and intimate gatherings.",
    features: ["Semi-Heavy Design", "Wrist & Finger Detail"],
    imagePlaceholder: "Engagement Mehndi Design",
    images: [
      {
        src: "/assets/showcase/showcase-1.jpeg",
        alt: "Engagement Mehndi Design",
      },
    ],
  },
  {
    id: "groom",
    tabLabel: "Groom Mehndi",
    subtitle: "Groom Mehndi",
    description:
      "Minimalistic or traditional palm designs specifically curated for the groom.",
    features: ["Minimalist Patterns", "Ganesh/Om Motifs"],
    imagePlaceholder: "Groom Mehndi Design",
    images: [
      {
        src: "/assets/generated/gallery-1.dim_400x400.jpg",
        alt: "Groom Mehndi Design",
      },
    ],
  },
  {
    id: "family",
    tabLabel: "Family Packages",
    subtitle: "Family Mehndi",
    description:
      "Special discounted packages for the families of the bride and groom.",
    features: ["Bulk Booking Discounts", "Coordinated Designs"],
    imagePlaceholder: "Family Package Mehndi",
    images: [
      { src: "/assets/showcase/showcase-2.jpeg", alt: "Family Package Mehndi" },
    ],
  },
  {
    id: "guest",
    tabLabel: "Guest Mehndi",
    subtitle: "Guest Mehndi",
    description:
      "Fast and beautiful designs for large gatherings and Sangeet parties.",
    features: ["Hourly Rates Available", "Quick & Stylish"],
    imagePlaceholder: "Guest Mehndi Design",
    images: [
      {
        src: "/assets/generated/gallery-2.dim_400x400.jpg",
        alt: "Guest Mehndi Design",
      },
    ],
  },
  {
    id: "babyshower",
    tabLabel: "Baby Shower",
    subtitle: "Baby Shower Mehndi",
    description:
      "Belly henna and traditional hands for the expecting mother (Godh Bharai).",
    features: ["Safe & Natural Henna", "Traditional Symbols"],
    imagePlaceholder: "Baby Shower Mehndi",
    images: [
      { src: "/assets/showcase/showcase-3.jpeg", alt: "Baby Shower Mehndi" },
    ],
  },
  {
    id: "festivals",
    tabLabel: "Festivals",
    subtitle: "Festival Mehndi",
    description:
      "Special designs for Karwa Chauth, Teej, Diwali, and Anniversaries.",
    features: ["Festival Specials", "Intricate Patterns"],
    imagePlaceholder: "Festival Mehndi Design",
    images: [
      {
        src: "/assets/generated/gallery-3.dim_400x600.jpg",
        alt: "Festival Mehndi Design",
      },
    ],
  },
];

export function EventsMehndiPage({
  navigateTo,
}: { navigateTo: (page: PageType) => void }) {
  const [activeTab, setActiveTab] = useState(0);
  const tab = EVENTS_TABS[activeTab];
  const heroRef = useScrollReveal();
  const contentRef = useScrollReveal();

  return (
    <div
      className="min-h-screen bg-background"
      data-ocid="events.page"
      style={{ paddingTop: "80px" }}
    >
      {/* Page Hero */}
      <div
        className="relative py-14 px-4"
        style={{
          background:
            "linear-gradient(135deg, #3b1a0a 0%, #5c2d0e 40%, #7a3d12 70%, #3b1a0a 100%)",
        }}
      >
        {/* Decorative pattern overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, #D4A017 0%, transparent 50%), radial-gradient(circle at 80% 20%, #C9973A 0%, transparent 40%)",
          }}
        />

        <div className="relative max-w-4xl mx-auto text-center" ref={heroRef}>
          <button
            type="button"
            onClick={() => navigateTo("home")}
            data-ocid="events.back_button"
            className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border text-sm font-medium transition-all hover:scale-105"
            style={{
              borderColor: "rgba(212,160,23,0.5)",
              color: "#D4A017",
              background: "rgba(212,160,23,0.08)",
            }}
          >
            <ArrowLeft size={16} />
            Back to Home
          </button>

          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles size={28} style={{ color: "#D4A017" }} />
            <h1
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold"
              style={{ color: "#F5E6C8" }}
            >
              Wedding &amp; Occasion Mehndi
            </h1>
            <Sparkles size={28} style={{ color: "#D4A017" }} />
          </div>
          <p
            className="text-lg md:text-xl max-w-2xl mx-auto"
            style={{ color: "rgba(245,230,200,0.75)" }}
          >
            Celebrating every milestone with the color of joy.
          </p>
          <div
            className="mt-6 mx-auto h-1 w-24 rounded-full"
            style={{ background: "linear-gradient(90deg, #D4A017, #C9973A)" }}
          />
        </div>
      </div>

      {/* Tab Navigation - Big Cards */}
      <div
        className="py-10 px-4"
        style={{
          background: "linear-gradient(180deg, #1a0a03 0%, #2a1205 100%)",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <p
            className="text-center text-xs font-bold tracking-widest uppercase mb-6"
            style={{ color: "#C9973A" }}
          >
            Choose Your Occasion
          </p>
          <div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
            data-ocid="events.tabs"
          >
            {EVENTS_TABS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(idx)}
                data-ocid={`events.tab.${idx + 1}`}
                className="relative rounded-xl py-4 px-3 text-center font-semibold text-sm transition-all duration-200 hover:scale-105"
                style={{
                  background:
                    activeTab === idx
                      ? "linear-gradient(135deg, #8B4513 0%, #C9973A 100%)"
                      : "rgba(255,255,255,0.05)",
                  border:
                    activeTab === idx
                      ? "2px solid #D4A017"
                      : "2px solid rgba(212,160,23,0.2)",
                  color:
                    activeTab === idx ? "#F5E6C8" : "rgba(245,230,200,0.6)",
                  boxShadow:
                    activeTab === idx
                      ? "0 4px 20px rgba(212,160,23,0.3)"
                      : "none",
                }}
              >
                {activeTab === idx && (
                  <span
                    className="absolute -top-1 -right-1 w-3 h-3 rounded-full"
                    style={{ background: "#D4A017" }}
                  />
                )}
                <span className="block leading-tight">{t.tabLabel}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Active Tab Content */}
      <div
        className="py-14 px-4"
        style={{ background: "#F9F1E4" }}
        data-ocid="events.tab_content"
      >
        <div className="max-w-5xl mx-auto" ref={contentRef}>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Image — show real photo or placeholder */}
            {tab.images && tab.images.length > 0 ? (
              <div
                className="scroll-reveal relative rounded-2xl overflow-hidden aspect-square group shadow-lg"
                style={{ minHeight: "320px" }}
              >
                <img
                  src={tab.images[0].src}
                  alt={tab.images[0].alt}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ) : (
              <div
                className="scroll-reveal relative rounded-2xl overflow-hidden aspect-square flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, #8B4513 0%, #3b1a0a 60%, #5c2d0e 100%)",
                  minHeight: "320px",
                }}
              >
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 50% 50%, #D4A017 0%, transparent 60%)",
                  }}
                />
                <div className="text-center z-10 px-8">
                  <div
                    className="text-6xl mb-4"
                    style={{
                      filter: "drop-shadow(0 0 12px rgba(212,160,23,0.6))",
                    }}
                  >
                    🌸
                  </div>
                  <p
                    className="font-display text-lg font-semibold"
                    style={{ color: "rgba(245,230,200,0.8)" }}
                  >
                    {tab.imagePlaceholder}
                  </p>
                  <p
                    className="text-xs mt-2"
                    style={{ color: "rgba(245,230,200,0.5)" }}
                  >
                    Design image coming soon
                  </p>
                </div>
              </div>
            )}

            {/* Content */}
            <div className="scroll-reveal" style={{ transitionDelay: "0.15s" }}>
              <p
                className="text-xs font-bold tracking-widest uppercase mb-2"
                style={{ color: "#C9973A" }}
              >
                {tab.subtitle}
              </p>
              <h2
                className="font-display text-3xl md:text-4xl font-bold mb-5"
                style={{ color: "#3b1a0a" }}
              >
                {tab.tabLabel}
              </h2>
              <p
                className="text-base leading-relaxed mb-8"
                style={{ color: "#5c3a1e" }}
              >
                {tab.description}
              </p>

              {/* Feature Badges */}
              <div className="mb-8">
                <p
                  className="text-xs font-bold tracking-widest uppercase mb-3"
                  style={{ color: "#8B4513" }}
                >
                  Includes
                </p>
                <div
                  className="flex flex-wrap gap-3"
                  data-ocid="events.features"
                >
                  {tab.features.map((feat) => (
                    <span
                      key={feat}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold"
                      style={{
                        background:
                          "linear-gradient(135deg, #8B4513 0%, #C9973A 100%)",
                        color: "#F5E6C8",
                        boxShadow: "0 2px 10px rgba(139,69,19,0.3)",
                      }}
                    >
                      <Sparkles size={12} />
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Book CTA */}
              <button
                type="button"
                onClick={() => {
                  navigateTo("home");
                  setTimeout(() => {
                    document
                      .getElementById("booking")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }, 300);
                }}
                data-ocid="events.book_button"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-bold text-base transition-all hover:scale-105 hover:shadow-lg"
                style={{
                  background:
                    "linear-gradient(135deg, #8B4513 0%, #C9973A 100%)",
                  color: "#F5E6C8",
                  boxShadow: "0 4px 20px rgba(139,69,19,0.4)",
                }}
              >
                Book This Style
              </button>
            </div>
          </div>

          {/* Tab indicator dots */}
          <div className="flex justify-center gap-2 mt-12">
            {EVENTS_TABS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(idx)}
                data-ocid={`events.dot.${idx + 1}`}
                className="rounded-full transition-all duration-200"
                aria-label={`Go to tab ${idx + 1}`}
                style={{
                  width: activeTab === idx ? "28px" : "10px",
                  height: "10px",
                  background:
                    activeTab === idx
                      ? "linear-gradient(90deg, #8B4513, #C9973A)"
                      : "rgba(139,69,19,0.25)",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom CTA strip */}
      <div
        className="py-10 px-4 text-center"
        style={{
          background: "linear-gradient(135deg, #3b1a0a 0%, #5c2d0e 100%)",
        }}
      >
        <p
          className="font-display text-2xl font-bold mb-2"
          style={{ color: "#F5E6C8" }}
        >
          Ready to celebrate your special occasion?
        </p>
        <p className="mb-6 text-sm" style={{ color: "rgba(245,230,200,0.65)" }}>
          Call us at{" "}
          <a
            href="tel:+919776456382"
            className="font-bold underline"
            style={{ color: "#D4A017" }}
          >
            +91 9776456382
          </a>{" "}
          to book your session.
        </p>
        <button
          type="button"
          onClick={() => navigateTo("home")}
          data-ocid="events.back_home_button"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border font-semibold text-sm transition-all hover:scale-105"
          style={{
            borderColor: "rgba(212,160,23,0.5)",
            color: "#D4A017",
            background: "rgba(212,160,23,0.08)",
          }}
        >
          <ArrowLeft size={16} />
          Back to Home
        </button>
      </div>
    </div>
  );
}
