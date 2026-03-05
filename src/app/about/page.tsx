import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Stapleton Road Gallery's mission to support underrepresented artists through exhibitions, funding, and community.",
};

const TEAM = [
  { name: "Executive Director", role: "Leadership" },
  { name: "Curator", role: "Exhibitions" },
  { name: "Programs Manager", role: "Community" },
  { name: "Development Director", role: "Fundraising" },
];

export default function AboutPage() {
  return (
    <>
      {/* Mission statement — large and bold */}
      <section className="px-4 py-16 md:px-8 md:py-32">
        <div className="mx-auto max-w-[900px] text-center">
          <p className="font-heading text-2xl font-bold leading-snug text-black md:text-4xl lg:text-5xl">
            We believe every artist deserves access to exhibition space,
            funding, and a supportive community — regardless of background,
            identity, or connections.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white px-4 py-12 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1024px]">
          <h2 className="font-heading text-2xl font-bold text-black md:text-4xl">
            Our Story
          </h2>
          <div className="mt-6 max-w-[65ch] space-y-4 text-lg leading-relaxed text-charcoal">
            <p>
              Stapleton Road Gallery was founded on a simple observation: the
              art world&apos;s gatekeeping leaves too many talented artists on
              the outside. We set out to change that by creating a space where
              artistic merit — not pedigree — determines whose work is seen.
            </p>
            <p>
              As a 501(c)(3) non-profit, we provide free exhibition space,
              direct artist grants, and professional development for artists
              from underrepresented backgrounds. Our programming spans curated
              exhibitions, community workshops, mentorship programs, and an
              annual open call that has become one of the most inclusive in the
              region.
            </p>
            <p>
              Every dollar donated goes directly to supporting artists and
              keeping our doors open. No corporate sponsors. No paywalls. Just
              art and community.
            </p>
          </div>
        </div>
      </section>

      {/* Impact metrics */}
      <section className="px-4 py-12 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1024px]">
          <h2 className="text-center font-heading text-2xl font-bold text-black md:text-4xl">
            Our Impact
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center">
              <p className="font-heading text-4xl font-bold text-accent md:text-5xl">
                50+
              </p>
              <p className="mt-2 text-sm text-gray">Artists Supported</p>
            </div>
            <div className="text-center">
              <p className="font-heading text-4xl font-bold text-accent md:text-5xl">
                12
              </p>
              <p className="mt-2 text-sm text-gray">Exhibitions Hosted</p>
            </div>
            <div className="text-center">
              <p className="font-heading text-4xl font-bold text-accent md:text-5xl">
                $25K+
              </p>
              <p className="mt-2 text-sm text-gray">In Artist Grants</p>
            </div>
            <div className="text-center">
              <p className="font-heading text-4xl font-bold text-accent md:text-5xl">
                2K+
              </p>
              <p className="mt-2 text-sm text-gray">Community Visitors</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white px-4 py-12 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1024px]">
          <h2 className="font-heading text-2xl font-bold text-black md:text-4xl">
            Our Team
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((member) => (
              <div key={member.role}>
                <div className="aspect-square rounded-lg bg-border" />
                <h3 className="mt-4 font-heading text-lg font-semibold text-black">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm text-gray">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Us */}
      <section className="px-4 py-12 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1024px]">
          <h2 className="font-heading text-2xl font-bold text-black md:text-4xl">
            Visit Us
          </h2>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div>
              <p className="text-lg text-charcoal">
                123 Stapleton Road, Suite 200
                <br />
                City, State 00000
              </p>
              <div className="mt-4 space-y-1 text-charcoal">
                <p>Tuesday – Saturday: 11am – 6pm</p>
                <p>Sunday: 12pm – 5pm</p>
                <p>Monday: Closed</p>
              </div>
              <p className="mt-4 text-sm text-gray">
                Free admission. Wheelchair accessible. Street parking available.
              </p>
            </div>
            {/* Map placeholder */}
            <div className="aspect-video rounded-lg bg-border" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-charcoal px-4 py-12 text-center md:px-8 md:py-24">
        <h2 className="font-heading text-2xl font-bold text-white md:text-4xl">
          Get Involved
        </h2>
        <p className="mt-4 text-lg text-white/70">
          Whether you&apos;re an artist, donor, or art lover — there&apos;s a
          place for you here.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/submit"
            className="inline-flex h-14 items-center justify-center rounded-lg bg-accent px-8 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            Submit Your Work
          </Link>
          <Link
            href="/support"
            className="inline-flex h-14 items-center justify-center rounded-lg border-2 border-white px-8 text-base font-semibold text-white transition-colors hover:bg-white hover:text-charcoal"
          >
            Make a Donation
          </Link>
        </div>
      </section>
    </>
  );
}
