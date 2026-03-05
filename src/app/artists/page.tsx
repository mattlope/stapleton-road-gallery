import type { Metadata } from "next";
import ArtistGallery from "@/components/ArtistGallery";

export const metadata: Metadata = {
  title: "Artists",
  description:
    "Explore our featured artists working across painting, sculpture, photography, mixed media, and more.",
};

export default function ArtistsPage() {
  return (
    <section className="px-4 py-12 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1280px]">
        <h1 className="font-heading text-3xl font-bold text-black md:text-5xl">
          Artists
        </h1>
        <p className="mt-4 max-w-[65ch] text-lg text-gray">
          Discover the talented artists we support across all disciplines —
          from painting and sculpture to digital art and beyond.
        </p>

        <div className="mt-10">
          <ArtistGallery showFilter initialCount={24} />
        </div>
      </div>
    </section>
  );
}
