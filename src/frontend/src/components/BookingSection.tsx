import { createActor } from "@/backend";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useActor } from "@caffeineai/core-infrastructure";
import { CalendarCheck, Mail, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";

export function BookingSection() {
  const { actor } = useActor(createActor);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (actor) {
        await actor.submitInquiry(
          form.firstName,
          form.lastName,
          form.email,
          form.phone,
          form.service,
          form.date,
          form.message,
        );
      }
      // Build WhatsApp message with inquiry details
      const waText = encodeURIComponent(
        `New Booking Inquiry from ${form.firstName} ${form.lastName}\nPhone: ${form.phone}\nEmail: ${form.email}\nService: ${form.service}\nDate: ${form.date}\nMessage: ${form.message}`,
      );
      window.open(`https://wa.me/919776456382?text=${waText}`, "_blank");
      setSubmitted(true);
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        service: "",
        date: "",
        message: "",
      });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setError("Submission failed. Please try again or contact us directly.");
      console.error("Booking submission error:", err);
    } finally {
      setLoading(false);
    }
  };

  const containerRef = useScrollReveal();

  return (
    <section
      id="booking"
      className="py-20"
      style={{ background: "oklch(0.32 0.08 40)" }}
      data-ocid="booking.section"
    >
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        ref={containerRef}
      >
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* Left Info */}
          <div className="text-primary-foreground scroll-reveal">
            <span className="inline-block text-xs font-bold tracking-widest text-secondary uppercase mb-3">
              Reserve Your Date
            </span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-primary-foreground mb-5">
              Booking
            </h2>
            <p className="text-primary-foreground/80 mb-8 leading-relaxed">
              Get your preferred booking and mehndi service available for most
              occasions. Early booking is recommended for bridal ceremonies.
              Call or fill the form to reserve your special date.
            </p>

            <div className="space-y-4 mb-8">
              <a
                href="tel:+919776456382"
                className="flex items-center gap-3 text-primary-foreground/90 hover:text-secondary transition-smooth"
                data-ocid="booking.phone_link"
              >
                <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-secondary" />
                </div>
                <div>
                  <p className="text-xs opacity-70 mb-0.5">Call Us</p>
                  <p className="font-semibold">+91 9776456382</p>
                </div>
              </a>
              <a
                href="mailto:anilmehndiartist01@gmail.com"
                className="flex items-center gap-3 text-primary-foreground/90 hover:text-secondary transition-smooth"
                data-ocid="booking.email_link"
              >
                <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
                  <Mail size={18} className="text-secondary" />
                </div>
                <div>
                  <p className="text-xs opacity-70 mb-0.5">Email Us</p>
                  <p className="font-semibold">anilmehndiartist01@gmail.com</p>
                </div>
              </a>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/10 border border-secondary/20 mb-4">
              <CalendarCheck size={24} className="text-secondary shrink-0" />
              <p className="text-sm text-primary-foreground/80">
                <strong className="text-primary-foreground">
                  Book 4-6 weeks
                </strong>{" "}
                in advance for bridal mehndi to ensure availability on your
                special day.
              </p>
            </div>
            <a
              href="https://wa.me/919776456382"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="booking.whatsapp_link"
              className="flex items-center gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/30 hover:bg-green-500/20 transition-smooth"
            >
              <MessageCircle size={24} className="text-green-400 shrink-0" />
              <p className="text-sm text-primary-foreground/90">
                <strong className="text-primary-foreground">
                  Quick query?
                </strong>{" "}
                Chat directly on WhatsApp
              </p>
            </a>
          </div>

          {/* Form */}
          <div
            className="bg-card rounded-2xl p-8 shadow-2xl scroll-reveal"
            style={{ transitionDelay: "0.15s" }}
            data-ocid="booking.form_card"
          >
            <h3 className="font-display text-2xl font-bold text-foreground mb-6">
              Booking Request
            </h3>
            {error && (
              <div
                className="mb-4 flex items-start gap-2 rounded-lg border border-red-300/40 bg-red-50/10 px-4 py-3 text-sm text-red-400"
                data-ocid="booking.error_state"
              >
                <span className="mt-0.5 shrink-0">⚠️</span>
                <span>{error}</span>
              </div>
            )}
            {submitted ? (
              <div
                className="flex flex-col items-center justify-center py-12 text-center"
                data-ocid="booking.success_state"
              >
                <CalendarCheck size={48} className="text-secondary mb-4" />
                <h4 className="font-display text-xl font-bold text-foreground mb-2">
                  Booking Received!
                </h4>
                <p className="text-muted-foreground text-sm">
                  Thank you! Aapki inquiry WhatsApp pe bhi bhej di gayi hai.
                  We'll contact you within 24 hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-4"
                data-ocid="booking.form"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-first-name"
                      className="block text-xs font-semibold text-foreground/70 mb-1.5"
                    >
                      First Name
                    </label>
                    <input
                      id="booking-first-name"
                      type="text"
                      required
                      placeholder="Priya"
                      data-ocid="booking.first_name_input"
                      value={form.firstName}
                      onChange={(e) =>
                        setForm({ ...form, firstName: e.target.value })
                      }
                      className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-last-name"
                      className="block text-xs font-semibold text-foreground/70 mb-1.5"
                    >
                      Last Name
                    </label>
                    <input
                      id="booking-last-name"
                      type="text"
                      required
                      placeholder="Sharma"
                      data-ocid="booking.last_name_input"
                      value={form.lastName}
                      onChange={(e) =>
                        setForm({ ...form, lastName: e.target.value })
                      }
                      className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-xs font-semibold text-foreground/70 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    required
                    placeholder="priya@example.com"
                    data-ocid="booking.email_input"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold text-foreground/70 mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    data-ocid="booking.phone_input"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-xs font-semibold text-foreground/70 mb-1.5"
                    >
                      Service
                    </label>
                    <select
                      id="booking-service"
                      required
                      data-ocid="booking.service_select"
                      value={form.service}
                      onChange={(e) =>
                        setForm({ ...form, service: e.target.value })
                      }
                      className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                    >
                      <option value="">Select...</option>
                      <option>Bridal Elegance</option>
                      <option>Minimal & Contemporary</option>
                      <option>Events & Celebrations</option>
                      <option>Traditional Classics</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-semibold text-foreground/70 mb-1.5"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      required
                      data-ocid="booking.date_input"
                      value={form.date}
                      onChange={(e) =>
                        setForm({ ...form, date: e.target.value })
                      }
                      className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="booking-message"
                    className="block text-xs font-semibold text-foreground/70 mb-1.5"
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    id="booking-message"
                    rows={3}
                    placeholder="Tell us about your event, design preferences..."
                    data-ocid="booking.message_textarea"
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  data-ocid="booking.submit_button"
                  className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-lg transition-smooth hover:opacity-90 hover:shadow-lg text-sm disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
                      Sending...
                    </>
                  ) : (
                    "Confirm Booking & Chat on WhatsApp"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
