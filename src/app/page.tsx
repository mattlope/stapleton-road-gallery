import HeroSection from "@/components/HeroSection";
import ArtistGallery from "@/components/ArtistGallery";

export default function Home() {
  return (
    <>
      <HeroSection />

      {/* Artist Gallery — immediately below hero, no intro text (per claude.md) */}
      <section className="px-4 py-12 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <ArtistGallery showFilter initialCount={12} />
        </div>
      </section>
    </>
  );
}
