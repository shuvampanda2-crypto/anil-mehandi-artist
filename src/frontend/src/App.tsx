import { AboutSection } from "@/components/AboutSection";
import { BookingSection } from "@/components/BookingSection";
import { ContactFooter } from "@/components/ContactFooter";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ServicesSection } from "@/components/ServicesSection";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { BridalMehndiPage } from "@/pages/BridalMehndiPage";
import { EventsMehndiPage } from "@/pages/EventsMehndiPage";
import { GalleryPage } from "@/pages/GalleryPage";
import { MinimalMehndiPage } from "@/pages/MinimalMehndiPage";
import { ShowcasePage } from "@/pages/ShowcasePage";
import { TraditionalMehndiPage } from "@/pages/TraditionalMehndiPage";
import type { PageType } from "@/types/index";
import { useState } from "react";

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>("home");

  const navigateTo = (page: PageType) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar currentPage={currentPage} navigateTo={navigateTo} />
      {currentPage === "home" && (
        <main>
          <HeroSection />
          <ServicesSection navigateTo={navigateTo} />
          <AboutSection />
          <BookingSection />
          <ContactFooter />
        </main>
      )}
      {currentPage === "showcase" && <ShowcasePage navigateTo={navigateTo} />}
      {currentPage === "gallery" && <GalleryPage navigateTo={navigateTo} />}
      {currentPage === "bridalDetail" && (
        <BridalMehndiPage navigateTo={navigateTo} />
      )}
      {currentPage === "traditionalDetail" && (
        <TraditionalMehndiPage navigateTo={navigateTo} />
      )}
      {currentPage === "eventsDetail" && (
        <EventsMehndiPage navigateTo={navigateTo} />
      )}
      {currentPage === "minimalDetail" && (
        <MinimalMehndiPage navigateTo={navigateTo} />
      )}
      <WhatsAppButton />
    </div>
  );
}
