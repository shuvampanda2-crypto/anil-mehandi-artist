export type PageType =
  | "home"
  | "showcase"
  | "gallery"
  | "bridalDetail"
  | "traditionalDetail"
  | "minimalDetail"
  | "eventsDetail";

export interface NavItem {
  label: string;
  href: string;
  id: string;
  isPage?: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  image: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
  span?: "tall" | "wide" | "normal";
}

export interface ContactInfo {
  icon: string;
  label: string;
  value: string;
  href?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Gallery", href: "#gallery", id: "gallery", isPage: true },
  { label: "About", href: "#about", id: "about" },
  { label: "Booking", href: "#booking", id: "booking" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const SHOWCASE_CATEGORIES = [
  "Mandala Mehndi",
  "Engagement & Haldi",
  "Arabic & Floral",
  "Party Designs",
  "Kids & Casual",
  "Workshop Session",
] as const;

export const SERVICES: Service[] = [
  {
    id: "bridal",
    title: "Bridal Elegance",
    description:
      "Make your wedding day truly special with elaborate bridal mehndi sets including full hands, forearms, and detailed leg designs.",
    features: [
      "Complete Bridal Coverage",
      "Traditional & Modern Fusion",
      "Trial & Consultation Included",
    ],
    image: "/assets/generated/service-bridal.dim_600x400.jpg",
  },
  {
    id: "minimal",
    title: "Minimal & Contemporary",
    description:
      "Modern designs with minimal coverage—perfect for contemporary brides and trendy celebrations with a touch of elegance.",
    features: [
      "Minimalist Patterns",
      "Floral & Geometric Fusion",
      "Quick Turnaround Available",
    ],
    image: "/assets/generated/service-minimal.dim_600x400.jpg",
  },
  {
    id: "events",
    title: "Events & Celebrations",
    description:
      "Complete mehndi coordination for weddings, engagements, and celebrations with on-site teams and personalized services.",
    features: [
      "Event Management & Setup",
      "Multiple Artist Teams Available",
      "Haldi, Mehendi & Beyond",
    ],
    image: "/assets/generated/service-events.dim_600x400.jpg",
  },
  {
    id: "traditional",
    title: "Traditional Classics",
    description:
      "Timeless, beloved mehndi designs with full traditional coverage—from intricate to simple, for every age.",
    features: [
      "Full Traditional Coverage",
      "Family Designs & Kids Mehndi",
      "Affordable & Premium Options",
    ],
    image: "/assets/generated/service-traditional.dim_600x400.jpg",
  },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "g1",
    src: "/assets/generated/gallery-1.dim_400x400.jpg",
    alt: "Bridal mehndi design showcase",
    category: "Bridal",
    span: "normal",
  },
  {
    id: "g2",
    src: "/assets/generated/gallery-2.dim_400x400.jpg",
    alt: "Arabic henna pattern",
    category: "Arabic",
    span: "normal",
  },
  {
    id: "g3",
    src: "/assets/generated/gallery-3.dim_400x600.jpg",
    alt: "Full leg bridal mehndi",
    category: "Bridal",
    span: "tall",
  },
  {
    id: "g4",
    src: "/assets/generated/gallery-4.dim_400x600.jpg",
    alt: "Full arm bridal mehndi",
    category: "Bridal",
    span: "tall",
  },
  {
    id: "g5",
    src: "/assets/generated/gallery-5.dim_400x400.jpg",
    alt: "Geometric mandala henna",
    category: "Modern",
    span: "normal",
  },
  {
    id: "g6",
    src: "/assets/generated/gallery-6.dim_400x400.jpg",
    alt: "Wedding celebration mehndi",
    category: "Events",
    span: "normal",
  },
];
