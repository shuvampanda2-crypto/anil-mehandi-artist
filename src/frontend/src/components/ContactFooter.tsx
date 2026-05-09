import { useScrollReveal } from "@/hooks/useScrollReveal";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";

const quickLinks = ["Home", "Services", "Gallery", "About", "Booking"];
const serviceLinks = [
  "Bridal Elegance",
  "Minimal & Contemporary",
  "Events & Celebrations",
  "Traditional Classics",
];

export function ContactFooter() {
  const handleScroll = (id: string) => {
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const contactRef = useScrollReveal();
  const footerRef = useScrollReveal();

  return (
    <footer data-ocid="footer.section">
      {/* Contact Bar */}
      <section
        id="contact"
        className="bg-muted/40 border-t border-primary/10 py-16"
        data-ocid="contact.section"
      >
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          ref={contactRef}
        >
          <div className="text-center mb-10 scroll-reveal">
            <h2 className="font-display text-3xl font-bold text-foreground">
              Contact Us
            </h2>
            <div className="mt-3 mx-auto w-16 h-1 rounded-full bg-secondary" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto mb-12">
            <a
              href="tel:+919776456382"
              data-ocid="contact.phone_link"
              className="scroll-reveal flex flex-col items-center gap-3 p-6 bg-card rounded-xl border border-primary/10 hover:border-primary/40 transition-smooth group"
              style={{ transitionDelay: "0.1s" }}
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-smooth">
                <Phone
                  size={20}
                  className="text-primary group-hover:text-primary-foreground transition-smooth"
                />
              </div>
              <div className="text-center">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                  Phone
                </p>
                <p className="text-sm font-semibold text-foreground">
                  +91 9776456382
                </p>
              </div>
            </a>
            <a
              href="mailto:anilmehndiartist01@gmail.com"
              data-ocid="contact.email_link"
              className="scroll-reveal flex flex-col items-center gap-3 p-6 bg-card rounded-xl border border-primary/10 hover:border-primary/40 transition-smooth group"
              style={{ transitionDelay: "0.2s" }}
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-smooth">
                <Mail
                  size={20}
                  className="text-primary group-hover:text-primary-foreground transition-smooth"
                />
              </div>
              <div className="text-center">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                  Email
                </p>
                <p className="text-sm font-semibold text-foreground break-all">
                  anilmehndiartist01@gmail.com
                </p>
              </div>
            </a>
            <div
              data-ocid="contact.address_card"
              className="scroll-reveal flex flex-col items-center gap-3 p-6 bg-card rounded-xl border border-primary/10"
              style={{ transitionDelay: "0.3s" }}
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <MapPin size={20} className="text-primary" />
              </div>
              <div className="text-center">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                  Address
                </p>
                <p className="text-sm font-semibold text-foreground">
                  BMC Keshari Mall, 2nd St, Unit-2
                </p>
                <p className="text-xs text-muted-foreground">
                  Ashok Nagar, Bhubaneswar, Odisha 751009
                </p>
              </div>
            </div>
          </div>

          {/* Google Maps */}
          <div
            className="max-w-5xl mx-auto scroll-reveal"
            style={{ transitionDelay: "0.2s" }}
          >
            <h3 className="font-display text-xl font-semibold text-foreground text-center mb-6">
              Find Us Here
            </h3>
            <div
              className="map-zoom-container shadow-lg border border-primary/20"
              data-ocid="contact.map"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d676.6809585911863!2d85.8325321153832!3d20.265722268188256!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19a71cab9064f1%3A0xf9f08ab8ac7f2eb5!2sBMC%20Keshari%20Mall!5e1!3m2!1sen!2sin!4v1778091249745!5m2!1sen!2sin"
                width="100%"
                height="380"
                style={{ border: 0, minHeight: "350px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Anil Mehandi Art Location - BMC Keshari Mall, Ashok Nagar, Bhubaneswar"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer Main */}
      <div className="bg-card border-t border-primary/10 py-12" ref={footerRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="scroll-reveal">
              <div className="mb-4">
                <p className="font-display text-2xl font-bold text-primary tracking-wide">
                  ANIL
                </p>
                <p className="font-body text-xs tracking-widest text-secondary uppercase font-semibold">
                  Mehandi Artist
                </p>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                Bringing traditional Indian mehndi art to modern celebrations
                with passion, precision and pride.
              </p>
              {/* Social Icons */}
              <div className="flex gap-3" data-ocid="footer.social_links">
                <a
                  href="https://www.instagram.com/anilmehedi_bmc_keshri231?utm_source=qr&igsh=ejVxeGlnenA4MXR0"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  data-ocid="footer.instagram_link"
                  className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
                >
                  <Instagram size={16} />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  data-ocid="footer.youtube_link"
                  className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
                >
                  <Youtube size={16} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  data-ocid="footer.facebook_link"
                  className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
                >
                  <Facebook size={16} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="scroll-reveal" style={{ transitionDelay: "0.1s" }}>
              <h4 className="font-display text-sm font-bold text-foreground uppercase tracking-wide mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link}>
                    <button
                      type="button"
                      onClick={() => handleScroll(link)}
                      className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="scroll-reveal" style={{ transitionDelay: "0.2s" }}>
              <h4 className="font-display text-sm font-bold text-foreground uppercase tracking-wide mb-4">
                Services
              </h4>
              <ul className="space-y-2">
                {serviceLinks.map((link) => (
                  <li key={link}>
                    <button
                      type="button"
                      onClick={() => handleScroll("services")}
                      className="text-sm text-muted-foreground hover:text-primary transition-smooth text-left"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="scroll-reveal" style={{ transitionDelay: "0.3s" }}>
              <h4 className="font-display text-sm font-bold text-foreground uppercase tracking-wide mb-4">
                Get In Touch
              </h4>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p className="flex items-start gap-2">
                  <Phone size={14} className="text-secondary mt-0.5 shrink-0" />{" "}
                  +91 9776456382
                </p>
                <p className="flex items-start gap-2">
                  <Mail size={14} className="text-secondary mt-0.5 shrink-0" />{" "}
                  anilmehndiartist01@gmail.com
                </p>
                <p className="flex items-start gap-2">
                  <MapPin
                    size={14}
                    className="text-secondary mt-0.5 shrink-0"
                  />{" "}
                  BMC Keshari Mall, 2nd St, Unit-2, Ashok Nagar, Bhubaneswar,
                  Odisha 751009
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-primary py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-primary-foreground/80">
          <p>Copyright © Anil Mehandi Art {new Date().getFullYear()}</p>
          <p>Built with @shuvamcreates</p>
        </div>
      </div>
    </footer>
  );
}
