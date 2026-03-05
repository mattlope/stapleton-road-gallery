import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Exhibitions",
  description:
    "Current, upcoming, and past exhibitions at Stapleton Road Gallery featuring underrepresented artists.",
};

// Placeholder exhibition data — will be fetched from Airtable
const EXHIBITIONS = {
  current: {
    slug: "voices-unheard",
    title: "Voices Unheard",
    dates: "February 15 – April 30, 2026",
    description:
      "A group exhibition bringing together twelve artists whose work challenges dominant narratives and amplifies marginalized perspectives across painting, photography, and installation.",
    artists: ["Maya Johnson", "Amara Osei", "Fatima Al-Rashid", "Darius Washington"],
  },
  upcoming: [
    {
      slug: "material-memory",
      title: "Material Memory",
      dates: "May 15 – July 31, 2026",
      description:
        "Exploring how artists use found and reclaimed materials to preserve cultural memory and reimagine history.",
    },
    {
      slug: "digital-futures",
      title: "Digital Futures",
      dates: "August 15 – October 31, 2026",
      description:
        "A survey of emerging digital art practices from artists working at the intersection of technology and social justice.",
    },
  ],
  past: [
    {
      slug: "first-light",
      title: "First Light",
      dates: "October 1 – December 15, 2025",
      description: "Our inaugural exhibition featuring ten emerging artists from across the region.",
    },
  ],
};

export default function ExhibitionsPage() {
  return (
    <section className="px-4 py-12 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1024px]">
        <h1 className="font-heading text-3xl font-bold text-black md:text-5xl">
          Exhibitions
        </h1>

        {/* Current Exhibition */}
        <div className="mt-12">
          <h2 className="font-heading text-sm font-semibold uppercase tracking-widest text-accent">
            Now on View
          </h2>
          <Link
            href={`/exhibitions/${EXHIBITIONS.current.slug}`}
            className="mt-4 block rounded-lg bg-white p-8 shadow-sm transition-shadow hover:shadow-md md:p-10"
          >
            <div className="aspect-video rounded-lg bg-border" />
            <h3 className="mt-6 font-heading text-2xl font-bold text-black md:text-3xl">
              {EXHIBITIONS.current.title}
            </h3>
            <p className="mt-2 text-sm font-medium text-accent">
              {EXHIBITIONS.current.dates}
            </p>
            <p className="mt-3 max-w-[65ch] text-base text-gray">
              {EXHIBITIONS.current.description}
            </p>
            <p className="mt-3 text-sm text-charcoal">
              <span className="font-medium">Featuring: </span>
              {EXHIBITIONS.current.artists.join(", ")}
            </p>
          </Link>
        </div>

        {/* Upcoming */}
        <div className="mt-16">
          <h2 className="font-heading text-sm font-semibold uppercase tracking-widest text-charcoal">
            Upcoming
          </h2>
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            {EXHIBITIONS.upcoming.map((ex) => (
              <Link
                key={ex.slug}
                href={`/exhibitions/${ex.slug}`}
                className="block rounded-lg bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="aspect-video rounded-lg bg-border" />
                <h3 className="mt-4 font-heading text-xl font-bold text-black">
                  {ex.title}
                </h3>
                <p className="mt-1 text-sm text-accent">{ex.dates}</p>
                <p className="mt-2 text-sm text-gray">{ex.description}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Past */}
        <div className="mt-16">
          <h2 className="font-heading text-sm font-semibold uppercase tracking-widest text-charcoal">
            Past Exhibitions
          </h2>
          <div className="mt-4 space-y-4">
            {EXHIBITIONS.past.map((ex) => (
              <Link
                key={ex.slug}
                href={`/exhibitions/${ex.slug}`}
                className="flex items-center justify-between rounded-lg bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div>
                  <h3 className="font-heading text-lg font-bold text-black">
                    {ex.title}
                  </h3>
                  <p className="mt-1 text-sm text-gray">{ex.dates}</p>
                </div>
                <span className="text-sm text-accent">View &rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
