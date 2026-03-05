"use client";

import { useState } from "react";
import ArtistCard, { ArtistCardSkeleton } from "./ArtistCard";
import FilterBar from "./FilterBar";
import { ARTISTS, filterArtists, type Medium } from "@/lib/data";
import type { Artist } from "@/lib/data";

interface ArtistGalleryProps {
  artists?: Artist[];
  showFilter?: boolean;
  initialCount?: number;
}

export default function ArtistGallery({
  artists: propArtists,
  showFilter = true,
  initialCount = 12,
}: ArtistGalleryProps) {
  const [activeMedium, setActiveMedium] = useState<Medium>("All");
  const [visibleCount, setVisibleCount] = useState(initialCount);

  const allArtists = propArtists ?? ARTISTS;
  const filtered =
    activeMedium === "All"
      ? allArtists
      : allArtists.filter((a) => a.medium === activeMedium);
  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  function handleFilterChange(medium: Medium) {
    setActiveMedium(medium);
    setVisibleCount(initialCount);
  }

  if (allArtists.length === 0) {
    return (
      <p className="py-12 text-center text-gray">
        No artists to display yet.
      </p>
    );
  }

  return (
    <div>
      {showFilter && (
        <div className="mb-8">
          <FilterBar active={activeMedium} onChange={handleFilterChange} />
        </div>
      )}

      {visible.length === 0 ? (
        <p className="py-12 text-center text-gray">
          No artists found for this medium.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((artist) => (
            <ArtistCard
              key={artist.id}
              name={artist.name}
              slug={artist.slug}
              medium={artist.medium}
              image={artist.image}
            />
          ))}
        </div>
      )}

      {hasMore && (
        <div className="mt-12 text-center">
          <button
            onClick={() => setVisibleCount((c) => c + initialCount)}
            className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-charcoal px-8 font-semibold text-charcoal transition-colors hover:bg-charcoal hover:text-white"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
}

export function ArtistGallerySkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }, (_, i) => (
        <ArtistCardSkeleton key={i} />
      ))}
    </div>
  );
}
