import type { Metadata } from "next";
import DonationForm from "@/components/DonationForm";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Support underrepresented artists with a tax-deductible donation to Stapleton Road Gallery, a 501(c)(3) non-profit.",
};

export default function SupportPage() {
  return (
    <section className="px-4 py-12 md:px-8 md:py-24">
      <div className="mx-auto max-w-[800px]">
        {/* Header */}
        <div className="text-center">
          <h1 className="font-heading text-3xl font-bold text-black md:text-5xl">
            Support Underrepresented Artists
          </h1>
          <p className="mt-4 text-lg text-gray">
            Your donation directly funds exhibitions, artist grants, and
            community programs that create opportunities for artists who have
            been historically excluded from the art world.
          </p>
        </div>

        {/* Impact metrics */}
        <div className="mt-12 grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="font-heading text-3xl font-bold text-accent md:text-4xl">
              50+
            </p>
            <p className="mt-1 text-sm text-gray">Artists Supported</p>
          </div>
          <div>
            <p className="font-heading text-3xl font-bold text-accent md:text-4xl">
              12
            </p>
            <p className="mt-1 text-sm text-gray">Exhibitions Hosted</p>
          </div>
          <div>
            <p className="font-heading text-3xl font-bold text-accent md:text-4xl">
              $25K+
            </p>
            <p className="mt-1 text-sm text-gray">In Artist Grants</p>
          </div>
        </div>

        {/* Donation form */}
        <div className="mx-auto mt-12 max-w-[600px]">
          <DonationForm />
        </div>

        {/* How funds are used */}
        <div className="mt-16">
          <h2 className="text-center font-heading text-2xl font-bold text-black">
            How Your Donation Helps
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="font-heading text-lg font-semibold text-black">
                Artist Grants
              </h3>
              <p className="mt-2 text-sm text-gray">
                Direct funding for artists to create new work, purchase
                materials, and develop their practice.
              </p>
            </div>
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="font-heading text-lg font-semibold text-black">
                Exhibitions
              </h3>
              <p className="mt-2 text-sm text-gray">
                Curated exhibitions that give underrepresented artists
                professional gallery exposure and audience engagement.
              </p>
            </div>
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="font-heading text-lg font-semibold text-black">
                Community Programs
              </h3>
              <p className="mt-2 text-sm text-gray">
                Workshops, mentorships, and networking events that build
                supportive creative communities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
