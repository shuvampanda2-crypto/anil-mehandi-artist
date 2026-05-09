import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useState } from "react";

type PageType = "home" | "showcase" | "gallery";
type FilterType = "All" | "Bridal" | "Designer" | "Classic";

interface GalleryPageProps {
  navigateTo: (page: PageType) => void;
}

const STATS = [
  { value: "1000+", label: "Brides Adorned" },
  { value: "100%", label: "Satisfaction Rate" },
  { value: "15+", label: "Years of Artistry" },
  { value: "500+", label: "Designs Created" },
];

const FILTERS: FilterType[] = ["All", "Bridal", "Designer", "Classic"];

const GALLERY_ITEMS: {
  id: number;
  category: FilterType;
  src: string;
  title: string;
}[] = [
  {
    id: 1,
    category: "Bridal",
    title: "Elephant & Anil Bridal Design",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.28_pm-019e0c19-bb6d-750f-acc0-1c2cf648dc1e.jpeg",
  },
  {
    id: 2,
    category: "Bridal",
    title: "Intricate Full Arm Bridal",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.25_pm-019e0c19-bc7e-70ed-83bd-3731ce2be440.jpeg",
  },
  {
    id: 3,
    category: "Bridal",
    title: "Dulha-Dulhan Figures",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.24_pm-019e0c19-bd32-713b-8ae3-b734316a8b6a.jpeg",
  },
  {
    id: 4,
    category: "Bridal",
    title: "City Skyline Customized Bridal",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.27_pm-019e0c19-be49-759c-b717-8eaf95e8f33e.jpeg",
  },
  {
    id: 5,
    category: "Bridal",
    title: "Peacock & Dulha-Dulhan",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.33_pm_1-019e0c19-be3f-754d-8d47-031a2dbeeafe.jpeg",
  },
  {
    id: 6,
    category: "Bridal",
    title: "Elephant Peacock Kalash",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.41_pm_1-019e0c19-be6b-766a-ac9f-1e7112f37c43.jpeg",
  },
  {
    id: 7,
    category: "Bridal",
    title: "Lotus Colorful Full Hand",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.36_pm_1-019e0c19-be89-7375-a215-1d1ff442f389.jpeg",
  },
  {
    id: 8,
    category: "Bridal",
    title: "Lotus Birds Full Hand",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.28_pm_1-019e0c19-bf3b-76a5-875c-ab2e1f8bf7d4.jpeg",
  },
  {
    id: 9,
    category: "Bridal",
    title: "Kalash Parrot Elephant",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.26_pm-019e0c19-bf4e-7689-8069-aaa8e658c11b.jpeg",
  },
  {
    id: 10,
    category: "Bridal",
    title: "Portrait Medallion Bridal",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.10_pm_2-019e0c19-bf9c-722f-a89b-99c044938cda.jpeg",
  },
  {
    id: 11,
    category: "Bridal",
    title: "Elephant Flowers Full Hand",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.18_pm-019e0c19-bfe5-700b-96ff-f0797b8e5e3f.jpeg",
  },
  {
    id: 12,
    category: "Bridal",
    title: "Dulha-Dulhan Story Design",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.20_pm-019e0c19-bff6-752c-971c-7dc8f59725c8.jpeg",
  },
  {
    id: 13,
    category: "Bridal",
    title: "Portrait Dulha-Dulhan",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.21_pm_1-019e0c19-c0ac-76ef-bfb5-cd65a6e6660c.jpeg",
  },
  {
    id: 14,
    category: "Bridal",
    title: "Dulha-Dulhan Heart Design",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.31_pm-019e0c19-c03d-76b2-853f-608a2ad586ca.jpeg",
  },
  {
    id: 15,
    category: "Bridal",
    title: "Peacock Full Elbow",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.21_pm_2-019e0c19-c0c4-7581-b57d-e7c219608d3b.jpeg",
  },
  {
    id: 16,
    category: "Bridal",
    title: "Ganesh Radha-Krishna",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.20_pm_1-019e0c19-c116-70d8-b062-c6ab3227be5c.jpeg",
  },
  {
    id: 17,
    category: "Bridal",
    title: "Peacock Radha-Krishna",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.19_pm-019e0c19-c126-76ed-a71a-f395ab61d08f.jpeg",
  },
  {
    id: 18,
    category: "Bridal",
    title: "Customized Name Bridal",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.17_pm-019e0c19-c16e-763a-8ddd-5c2738ab1a2e.jpeg",
  },
  {
    id: 19,
    category: "Bridal",
    title: "Rose Customized Name",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.34_pm_1-019e0c19-c1e0-7620-b534-6378caab9175.jpeg",
  },
  {
    id: 20,
    category: "Bridal",
    title: "Elephant Procession",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.33_pm-019e0c19-c239-75bb-a22d-f71b3e0f0efe.jpeg",
  },
  {
    id: 21,
    category: "Bridal",
    title: "Lotus Peacock Elbow",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.27_pm_1-019e0c19-c258-71f0-8386-3767921cc9de.jpeg",
  },
  {
    id: 22,
    category: "Bridal",
    title: "Har Krishna Full Hand",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.23_pm-019e0c19-c2b5-7328-a469-96ff9aba584f.jpeg",
  },
  {
    id: 23,
    category: "Bridal",
    title: "Peacock Radha-Krishna Red",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.34_pm-019e0c19-c252-74cf-b3cb-2bf4932dde01.jpeg",
  },
  {
    id: 24,
    category: "Bridal",
    title: "Rishi Bharat Procession",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.14_pm-019e0c19-c2da-7298-9bc8-73f80f402ce3.jpeg",
  },
  {
    id: 25,
    category: "Bridal",
    title: "Elephant Kalash Dulha-Dulhan",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.30_pm-019e0c19-c2bd-705f-9713-a5c7dd8346b3.jpeg",
  },
  {
    id: 26,
    category: "Bridal",
    title: "Workshop Artist at Work",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.13_pm_1-019e0c19-c2d3-76ab-8fd5-755ff8ff4bb8.jpeg",
  },
  {
    id: 27,
    category: "Bridal",
    title: "Peacock Dulha-Dulhan Heart",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.21_pm-019e0c19-c2c6-752d-bf32-e42ec7b7e58a.jpeg",
  },
  {
    id: 28,
    category: "Bridal",
    title: "Rose Dulha-Dulhan Dark",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.36_pm-019e0c19-c466-76db-97d4-94d5995924ef.jpeg",
  },
  {
    id: 29,
    category: "Classic",
    title: "Circular Floral Classic",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.11_pm-019e0c19-c454-7468-b94b-6374518aaf4f.jpeg",
  },
  {
    id: 30,
    category: "Classic",
    title: "Geometric Diamond Pattern",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.22_pm_1-019e0c19-c48e-70ef-a001-369069679fca.jpeg",
  },
  {
    id: 31,
    category: "Designer",
    title: "Diagonal Geometric Designer",
    src: "/assets/whatsapp_image_2026-05-06_at_6.01.22_pm-019e0c19-c520-76a9-b3aa-d4957b9a6999.jpeg",
  },
];

export function GalleryPage({ navigateTo }: GalleryPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");
  const headerRef = useScrollReveal();
  const gridRef = useScrollReveal();
  const backRef = useScrollReveal();

  const filtered =
    activeFilter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === activeFilter);

  return (
    <div className="min-h-screen bg-background pt-20" data-ocid="gallery.page">
      {/* Header */}
      <section className="bg-card border-b border-primary/10 py-14 text-center px-4">
        <div className="max-w-3xl mx-auto scroll-reveal" ref={headerRef}>
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-widest uppercase mb-4">
            Gallery
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Our Mehndi Gallery
          </h1>
          <div className="mx-auto w-20 h-1 rounded-full bg-secondary mb-5" />
          <p className="text-muted-foreground text-lg leading-relaxed">
            Explore our exquisite Mehndi designs, captured in their full glory.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary py-10 px-4" data-ocid="gallery.stats">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              data-ocid={`gallery.stat.${stat.label.replace(/\s+/g, "_").toLowerCase()}`}
            >
              <p className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground">
                {stat.value}
              </p>
              <p className="text-primary-foreground/70 text-xs sm:text-sm font-medium mt-1 tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Filters */}
      <section
        className="bg-muted/30 border-b border-primary/10 py-5 px-4"
        data-ocid="gallery.filters"
      >
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-3 flex-wrap">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              data-ocid={`gallery.filter.${filter.toLowerCase()}`}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeFilter === filter
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-card text-foreground/70 border border-primary/20 hover:border-primary/50 hover:text-primary"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-14 px-4" data-ocid="gallery.grid">
        <div className="max-w-6xl mx-auto" ref={gridRef}>
          {filtered.length === 0 ? (
            <div
              className="text-center py-20 text-muted-foreground"
              data-ocid="gallery.empty_state"
            >
              <p className="text-4xl mb-4">🌿</p>
              <p className="text-lg font-medium">
                No designs in this category yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {filtered.map((item, i) => (
                <div
                  key={item.id}
                  data-ocid={`gallery.item.${i + 1}`}
                  className="scroll-reveal group relative rounded-2xl overflow-hidden aspect-square shadow-md hover:shadow-xl transition-all duration-300"
                  style={{ transitionDelay: `${i * 0.05}s` }}
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* Label */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-amber-100 font-semibold text-sm leading-tight drop-shadow">
                      {item.title}
                    </p>
                    <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-amber-400/25 text-amber-200 text-xs font-medium">
                      {item.category}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Back Navigation */}
      <section
        className="bg-muted/30 border-t border-primary/10 py-10 px-4 text-center"
        data-ocid="gallery.back_section"
      >
        <div
          className="max-w-xl mx-auto flex flex-col sm:flex-row gap-4 justify-center items-center scroll-reveal"
          ref={backRef}
        >
          <button
            type="button"
            onClick={() => navigateTo("showcase")}
            data-ocid="gallery.back_to_showcase_button"
            className="flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-primary text-primary font-semibold text-sm hover:bg-primary/5 transition-all duration-200"
          >
            ← Back to Showcase
          </button>
          <button
            type="button"
            onClick={() => navigateTo("home")}
            data-ocid="gallery.back_to_home_button"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-all duration-200"
          >
            🏠 Home
          </button>
        </div>
      </section>
    </div>
  );
}
