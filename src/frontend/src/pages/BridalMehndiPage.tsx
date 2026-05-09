import { useScrollReveal } from "@/hooks/useScrollReveal";
import type { PageType } from "@/types/index";
import { ArrowLeft, Sparkles } from "lucide-react";
import { useState } from "react";

interface BridalTab {
  id: string;
  tabLabel: string;
  subtitle: string;
  description: string;
  features: string[];
  imagePlaceholder: string;
  images?: { src: string; alt: string }[];
}

const BRIDAL_TABS: BridalTab[] = [
  {
    id: "bridal-design",
    tabLabel: "Bridal Mehndi Design",
    subtitle: "Classic Bridal",
    description:
      "Classic bridal mehndi covering hands and feet with intricate traditional patterns.",
    features: ["Full Hands (Front & Back)", "Standard Leg Design"],
    imagePlaceholder: "Classic Bridal Mehndi",
    images: [
      {
        src: "/assets/showcase/showcase-1.jpeg",
        alt: "Bridal Full Hand Design with Peacock",
      },
      {
        src: "/assets/showcase/showcase-2.jpeg",
        alt: "Traditional Bridal Full Hand",
      },
    ],
  },
  {
    id: "rajasthani",
    tabLabel: "Royal Rajasthani",
    subtitle: "Rajasthani Mehndi",
    description:
      "Inspired by Rajasthani royalty, featuring dulha-dulhan motifs, palki, and peacocks.",
    features: ["Dulha-Dulhan Figurines", "Heavy intricate detailing"],
    imagePlaceholder: "Royal Rajasthani Mehndi",
    images: [
      {
        src: "/assets/showcase/showcase-3.jpeg",
        alt: "Royal Rajasthani Dulha Dulhan",
      },
      {
        src: "/assets/showcase/showcase-4.jpeg",
        alt: "Rajasthani Peacock Bridal",
      },
    ],
  },
  {
    id: "customized",
    tabLabel: "Customized Bridal",
    subtitle: "Customized Love Story",
    description:
      "Personalized wedding story designs, including names, dates, and city skylines.",
    features: ["Personalized Story Elements", "Unique & Conceptual"],
    imagePlaceholder: "Customized Love Story Mehndi",
    images: [
      {
        src: "/assets/showcase/showcase-5.jpeg",
        alt: "Customized Name and Date Bridal",
      },
      {
        src: "/assets/generated/gallery-1.dim_400x400.jpg",
        alt: "Customized Rose and Lotus Bridal",
      },
    ],
  },
  {
    id: "portrait",
    tabLabel: "Portrait Bridal Mehndi",
    subtitle: "Portrait Mehndi",
    description:
      "High-definition realistic portraits of the bride and groom drawn with henna.",
    features: ["Realistic Face Sketches", "Premium Service"],
    imagePlaceholder: "Portrait Bridal Mehndi",
    images: [
      {
        src: "/assets/showcase/showcase-6.jpeg",
        alt: "Bride Groom Portrait Medallion",
      },
      {
        src: "/assets/generated/gallery-2.dim_400x400.jpg",
        alt: "Dulha Dulhan Heart Portrait",
      },
    ],
  },
  {
    id: "figure",
    tabLabel: "Figure Bridal Mehndi",
    subtitle: "Flowing Figures",
    description:
      "Detailed traditional figures including elephants, shehnai, kalash, and wedding procession.",
    features: ["Traditional Motifs", "Full Coverage"],
    imagePlaceholder: "Figure Bridal Mehndi",
    images: [
      {
        src: "/assets/generated/gallery-3.dim_400x600.jpg",
        alt: "Figure Bridal with Lady Portraits",
      },
      {
        src: "/assets/generated/gallery-4.dim_400x600.jpg",
        alt: "Elephant Kalash Dulha Dulhan",
      },
    ],
  },
  {
    id: "luxury",
    tabLabel: "Luxury & 3D Style",
    subtitle: "Luxury 3D Mehndi",
    description:
      "Modern 3D shading techniques and elbow/shoulder length luxury designs.",
    features: ["3D Shading Effects", "Ultra-Fine Detailing"],
    imagePlaceholder: "Luxury 3D Mehndi",
    images: [
      {
        src: "/assets/generated/gallery-5.dim_400x400.jpg",
        alt: "Luxury 3D Shading Bridal",
      },
      {
        src: "/assets/generated/gallery-6.dim_400x400.jpg",
        alt: "Ultra Fine Detailing Bridal",
      },
    ],
  },
];

export function BridalMehndiPage({
  navigateTo,
}: { navigateTo: (page: PageType) => void }) {
  const [activeTab, setActiveTab] = useState(0);
  const tab = BRIDAL_TABS[activeTab];
  const heroRef = useScrollReveal();
  const contentRef = useScrollReveal();

  return (
    <div
      className="min-h-screen bg-background"
      data-ocid="bridal.page"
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
            data-ocid="bridal.back_button"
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
              Bridal Mehndi Specialist
            </h1>
            <Sparkles size={28} style={{ color: "#D4A017" }} />
          </div>
          <p
            className="text-lg md:text-xl max-w-2xl mx-auto"
            style={{ color: "rgba(245,230,200,0.75)" }}
          >
            Exquisite, intricate, and timeless henna designs for your special
            day.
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
            Choose Your Style
          </p>
          <div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
            data-ocid="bridal.tabs"
          >
            {BRIDAL_TABS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(idx)}
                data-ocid={`bridal.tab.${idx + 1}`}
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
        data-ocid="bridal.tab_content"
      >
        <div className="max-w-5xl mx-auto" ref={contentRef}>
          <div className="grid md:grid-cols-2 gap-10 items-start">
            {/* Image — show first real photo or placeholder */}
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
                    🌿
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
                  data-ocid="bridal.features"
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
                data-ocid="bridal.book_button"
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

          {/* Additional images grid */}
          {tab.images && tab.images.length > 1 && (
            <div className="mt-10">
              <p
                className="text-xs font-bold tracking-widest uppercase mb-4 text-center"
                style={{ color: "#8B4513" }}
              >
                Our Work
              </p>
              <div
                className="grid grid-cols-2 sm:grid-cols-3 gap-4"
                data-ocid="bridal.image_grid"
              >
                {tab.images.slice(1).map((img, idx) => (
                  <div
                    key={img.src}
                    className="group relative rounded-xl overflow-hidden aspect-square shadow-md"
                    data-ocid={`bridal.image.${idx + 2}`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <p className="absolute bottom-2 left-2 right-2 text-xs text-amber-100 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow">
                      {img.alt}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab indicator dots */}
          <div className="flex justify-center gap-2 mt-12">
            {BRIDAL_TABS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(idx)}
                data-ocid={`bridal.dot.${idx + 1}`}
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
          Ready for your dream bridal mehndi?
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
          data-ocid="bridal.back_home_button"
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
