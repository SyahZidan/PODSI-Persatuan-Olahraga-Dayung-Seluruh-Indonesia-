import { HeroSlider } from "../components/HeroSlider";
import { NewsSection } from "../components/NewsSection";
import { AboutSection } from "../components/AboutSection";
import { SchedulePreviewSection } from "../components/SchedulePreviewSection";
import { AthletesSection } from "../components/AthletesSection";
import { SponsorsMarquee } from "../components/SponsorsMarquee";
import { GallerySection } from "../components/GallerySection";

export function Home() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      <HeroSlider />
      <NewsSection />
      <AboutSection />
      <SchedulePreviewSection />
      <GallerySection />
      <AthletesSection />
      <SponsorsMarquee />
    </div>
  );
}
