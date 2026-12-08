import { MotionProvider } from "@/components/MotionProvider";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { BrandStatement } from "@/components/BrandStatement";
import { CuisineSection } from "@/components/CuisineSection";
import { DishesDetailsSection } from "@/components/DishesDetailsSection";
import { AtmosphereSection } from "@/components/AtmosphereSection";
import { GallerySection } from "@/components/GallerySection";
import { ReservationSection } from "@/components/ReservationSection";
import { LocationSection } from "@/components/LocationSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <MotionProvider>
      <a
        href="#contenuto-principale"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-espresso focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest focus:text-cream"
      >
        Vai al contenuto principale
      </a>
      <Header />
      <main id="contenuto-principale">
        <Hero />
        <BrandStatement />
        <CuisineSection />
        <DishesDetailsSection />
        <AtmosphereSection />
        <GallerySection />
        <ReservationSection />
        <LocationSection />
      </main>
      <Footer />
    </MotionProvider>
  );
}
