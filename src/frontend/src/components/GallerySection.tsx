import { cn } from "@/lib/utils";
import { GALLERY_IMAGES } from "@/types/index";
import { X } from "lucide-react";
import { useState } from "react";

const FILTERS = ["All", "Bridal", "Arabic", "Modern", "Events"];

export function GallerySection() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered =
    filter === "All"
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((g) => g.category === filter);

  return (
    <section
      id="gallery"
      className="py-20 bg-muted/30"
      data-ocid="gallery.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block text-xs font-bold tracking-widest text-secondary uppercase mb-3">
            Our Work
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Gallery
          </h2>
          <div className="mt-4 mx-auto w-20 h-1 rounded-full bg-secondary" />
        </div>

        {/* Filter Tabs */}
        <div
          className="flex flex-wrap justify-center gap-2 mb-10"
          data-ocid="gallery.filters"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              data-ocid={`gallery.filter_${f.toLowerCase()}`}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-medium transition-smooth",
                filter === f
                  ? "bg-primary text-primary-foreground shadow"
                  : "bg-card text-foreground/70 border border-primary/20 hover:border-primary/50 hover:text-primary",
              )}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {filtered.map((img, idx) => (
            <button
              key={img.id}
              type="button"
              data-ocid={`gallery.item.${idx + 1}`}
              className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-xl w-full text-left"
              onClick={() => setLightbox(img.src)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full object-cover transition-smooth group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/30 transition-smooth flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-smooth text-white font-semibold text-sm bg-black/40 px-3 py-1 rounded-full">
                  {img.category}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <dialog
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 w-full h-full max-w-none max-h-none m-0 border-0"
          open
          data-ocid="gallery.lightbox"
        >
          <button
            type="button"
            className="absolute top-4 right-4 text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-smooth"
            onClick={() => setLightbox(null)}
            aria-label="Close lightbox"
            data-ocid="gallery.lightbox_close"
          >
            <X size={22} />
          </button>
          {/* biome-ignore lint/a11y/useKeyWithClickEvents: click to close backdrop */}
          <div
            className="absolute inset-0 -z-10"
            onClick={() => setLightbox(null)}
          />
          <img
            src={lightbox}
            alt="Gallery preview"
            className="max-h-[85vh] max-w-full rounded-xl shadow-2xl relative"
          />
        </dialog>
      )}
    </section>
  );
}
