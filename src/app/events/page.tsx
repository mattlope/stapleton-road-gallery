import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Upcoming events, openings, and workshops at Stapleton Road Gallery.",
};

// Placeholder event data — will be fetched from Airtable
const EVENTS = [
  {
    id: "1",
    title: "Opening Reception: Voices Unheard",
    date: "March 15, 2026",
    time: "6:00 PM – 9:00 PM",
    description:
      "Join us for the opening night of our latest group exhibition. Meet the artists, enjoy refreshments, and experience the work firsthand.",
    location: "Stapleton Road Gallery",
    type: "Opening",
  },
  {
    id: "2",
    title: "Artist Talk: Maya Johnson",
    date: "March 22, 2026",
    time: "2:00 PM – 3:30 PM",
    description:
      "Painter Maya Johnson discusses her practice, influences, and the intersection of identity and abstraction in her recent work.",
    location: "Stapleton Road Gallery",
    type: "Talk",
  },
  {
    id: "3",
    title: "Community Workshop: Introduction to Printmaking",
    date: "April 5, 2026",
    time: "10:00 AM – 1:00 PM",
    description:
      "Learn the basics of linocut printmaking with artist Sofia Mendez. All materials provided. Open to all skill levels.",
    location: "Stapleton Road Gallery – Studio",
    type: "Workshop",
  },
  {
    id: "4",
    title: "Panel: Building an Equitable Art World",
    date: "April 12, 2026",
    time: "4:00 PM – 5:30 PM",
    description:
      "A panel discussion with curators, gallery directors, and artists on creating more inclusive spaces in the contemporary art ecosystem.",
    location: "Stapleton Road Gallery",
    type: "Panel",
  },
];

const EVENT_TYPES = ["All", "Opening", "Talk", "Workshop", "Panel"] as const;

export default function EventsPage() {
  return (
    <section className="px-4 py-12 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1024px]">
        <h1 className="font-heading text-3xl font-bold text-black md:text-5xl">
          Events
        </h1>
        <p className="mt-4 max-w-[65ch] text-lg text-gray">
          Join us for exhibition openings, artist talks, community workshops,
          and more. All events are free and open to the public.
        </p>

        {/* Events list */}
        <div className="mt-10 space-y-6">
          {EVENTS.map((event) => (
            <article
              key={event.id}
              className="rounded-lg bg-white p-6 shadow-sm md:flex md:gap-8 md:p-8"
            >
              {/* Date block */}
              <div className="mb-4 flex-shrink-0 md:mb-0 md:w-32 md:text-center">
                <p className="font-heading text-sm font-semibold text-accent">
                  {event.date}
                </p>
                <p className="text-xs text-gray">{event.time}</p>
              </div>

              {/* Details */}
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-heading text-xl font-bold text-black">
                    {event.title}
                  </h3>
                  <span className="flex-shrink-0 rounded-full bg-off-white px-3 py-1 text-xs font-medium text-charcoal">
                    {event.type}
                  </span>
                </div>
                <p className="mt-2 text-base text-gray">{event.description}</p>
                <p className="mt-3 text-sm text-charcoal">
                  <span className="font-medium">Location: </span>
                  {event.location}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* No events fallback */}
        {EVENTS.length === 0 && (
          <p className="mt-12 text-center text-gray">
            No upcoming events at this time. Check back soon!
          </p>
        )}
      </div>
    </section>
  );
}
