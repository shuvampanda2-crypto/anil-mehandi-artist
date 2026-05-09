import { cn } from "@/lib/utils";
import { NAV_ITEMS, type PageType } from "@/types/index";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

interface NavbarProps {
  currentPage?: PageType;
  navigateTo?: (page: PageType) => void;
}

export function Navbar({ currentPage = "home", navigateTo }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      if (currentPage !== "home") return;
      const sections = NAV_ITEMS.map((item) => item.id);
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentPage]);

  const handleNavClick = (item: (typeof NAV_ITEMS)[number]) => {
    setIsOpen(false);
    if (item.isPage) {
      if (navigateTo) navigateTo(item.id as PageType);
      return;
    }
    if (currentPage !== "home" && navigateTo) {
      navigateTo("home");
      setActiveSection(item.id);
      setTimeout(() => {
        const el = document.querySelector(item.href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      setActiveSection(item.id);
      const el = document.querySelector(item.href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleShowcaseClick = () => {
    setIsOpen(false);
    if (navigateTo) navigateTo("showcase");
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-card shadow-md border-b border-primary/10"
          : "bg-card/95 backdrop-blur-sm",
      )}
      data-ocid="navbar"
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            type="button"
            onClick={() =>
              navigateTo ? navigateTo("home") : handleNavClick(NAV_ITEMS[0])
            }
            className="flex flex-col items-start leading-none transition-smooth hover:opacity-80"
            data-ocid="navbar.logo_link"
          >
            <span className="font-display text-2xl font-bold text-primary leading-tight tracking-wide">
              ANIL
            </span>
            <span className="font-body text-xs tracking-widest text-secondary uppercase font-semibold">
              Mehandi Artist
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => handleNavClick(item)}
                data-ocid={`navbar.${item.id}_link`}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-md transition-smooth",
                  (
                    item.isPage
                      ? currentPage === item.id
                      : currentPage === "home" && activeSection === item.id
                  )
                    ? "text-primary font-semibold"
                    : "text-foreground/70 hover:text-primary",
                )}
              >
                {item.label}
                {(item.isPage
                  ? currentPage === item.id
                  : currentPage === "home" && activeSection === item.id) && (
                  <span className="block h-0.5 bg-primary rounded-full mt-0.5" />
                )}
              </button>
            ))}
            <button
              type="button"
              onClick={handleShowcaseClick}
              data-ocid="navbar.showcase_link"
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-md transition-smooth",
                currentPage === "showcase"
                  ? "text-primary font-semibold"
                  : "text-foreground/70 hover:text-primary",
              )}
            >
              Our Showcase
              {currentPage === "showcase" && (
                <span className="block h-0.5 bg-primary rounded-full mt-0.5" />
              )}
            </button>
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+919776456382"
              data-ocid="navbar.call_button"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold transition-smooth hover:opacity-90 hover:shadow-lg"
            >
              <Phone size={15} />
              Call Now
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-md text-foreground/70 hover:text-primary transition-smooth"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            data-ocid="navbar.menu_toggle"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div
            className="lg:hidden border-t border-primary/10 bg-card py-4 px-2 space-y-1"
            data-ocid="navbar.mobile_menu"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                data-ocid={`navbar.mobile_${item.id}_link`}
                className={cn(
                  "w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-smooth",
                  (
                    item.isPage
                      ? currentPage === item.id
                      : currentPage === "home" && activeSection === item.id
                  )
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-foreground/70 hover:bg-primary/5 hover:text-primary",
                )}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={handleShowcaseClick}
              data-ocid="navbar.mobile_showcase_link"
              className={cn(
                "w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-smooth",
                currentPage === "showcase"
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-foreground/70 hover:bg-primary/5 hover:text-primary",
              )}
            >
              Our Showcase
            </button>
            <a
              href="tel:+919776456382"
              className="flex items-center gap-2 mx-2 mt-2 px-4 py-3 rounded-lg bg-primary text-primary-foreground text-sm font-semibold transition-smooth"
            >
              <Phone size={15} />
              Call Now: +91 97764 56382
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
