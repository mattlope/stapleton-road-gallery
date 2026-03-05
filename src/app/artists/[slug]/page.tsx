import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArtistBySlug, ARTISTS } from "@/lib/data";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return ARTISTS.map((artist) => ({ slug: artist.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const artist = getArtistBySlug(slug);
  if (!artist) return { title: "Artist Not Found" };

  return {
    title: artist.name,
    description: `View the portfolio and artist statement of ${artist.name}. ${artist.medium} artist based in ${artist.location}.`,
  };
}

export default async function ArtistPage({
  params,
}: {
  params: Params;
}) {
  const { slug } = await params;
  const artist = getArtistBySlug(slug);
  if (!artist) notFound();

  return (
    <>
      {/* Hero image — full-width artwork */}
      <div className="relative h-[40vh] w-full bg-border md:h-[50vh]">
        <Image
          src={artist.image}
          alt={`Featured artwork by ${artist.name}`}
          fill
          className="object-cover"
          priority
        />
      </div>

      <section className="px-4 py-12 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1024px]">
          {/* Back link */}
          <Link
            href="/artists"
            className="inline-flex items-center gap-1 text-sm text-gray transition-colors hover:text-accent"
          >
            &larr; Back to Artists
          </Link>

          {/* Artist info */}
          <h1 className="mt-6 font-heading text-3xl font-bold text-black md:text-5xl">
            {artist.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-gray">
            <span>{artist.medium}</span>
            <span aria-hidden="true">|</span>
            <span>{artist.location}</span>
          </div>

          {/* External links */}
          {(artist.website || artist.instagram) && (
            <div className="mt-4 flex gap-4">
              {artist.website && (
                <a
                  href={artist.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                >
                  Website &rarr;
                </a>
              )}
              {artist.instagram && (
                <a
                  href={`https://instagram.com/${artist.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                >
                  @{artist.instagram}
                </a>
              )}
            </div>
          )}

          {/* Artist statement */}
          <div className="mt-10">
            <h2 className="font-heading text-2xl font-bold text-black">
              Artist Statement
            </h2>
            <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-charcoal">
              {artist.bio}
            </p>
          </div>

          {/* Portfolio gallery */}
          {artist.portfolio.length > 0 && (
            <div className="mt-16">
              <h2 className="font-heading text-2xl font-bold text-black">
                Portfolio
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {artist.portfolio.map((work, i) => (
                  <figure key={i}>
                    <div className="relative aspect-square overflow-hidden rounded-lg bg-border">
                      <Image
                        src={work.src}
                        alt={`${work.title} by ${artist.name}, ${work.year}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                    <figcaption className="mt-2">
                      <p className="text-sm font-medium text-charcoal">
                        {work.title}
                      </p>
                      <p className="text-xs text-gray">{work.year}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
