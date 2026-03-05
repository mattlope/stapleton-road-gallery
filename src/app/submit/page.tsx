import type { Metadata } from "next";
import SubmissionForm from "@/components/SubmissionForm";

export const metadata: Metadata = {
  title: "Submit Your Work",
  description:
    "Apply to exhibit at Stapleton Road Gallery. We welcome submissions from underrepresented artists across all media.",
};

export default function SubmitPage() {
  return (
    <section className="px-4 py-12 md:px-8 md:py-24">
      <div className="mx-auto max-w-[768px]">
        <h1 className="font-heading text-3xl font-bold text-black md:text-5xl">
          Submit Your Work
        </h1>
        <p className="mt-4 max-w-[65ch] text-lg text-gray">
          We welcome submissions from underrepresented artists across all
          disciplines. Our curatorial team reviews applications on a rolling
          basis.
        </p>

        {/* Guidelines */}
        <div className="mt-8 rounded-lg border border-border bg-white p-6">
          <h2 className="font-heading text-base font-semibold text-black">
            Submission Guidelines
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-gray">
            <li className="flex gap-2">
              <span className="text-accent" aria-hidden="true">&#x2022;</span>
              Submit 3-5 high-quality images of recent work
            </li>
            <li className="flex gap-2">
              <span className="text-accent" aria-hidden="true">&#x2022;</span>
              Include a current artist statement (50-3000 characters)
            </li>
            <li className="flex gap-2">
              <span className="text-accent" aria-hidden="true">&#x2022;</span>
              We prioritize artists from underrepresented backgrounds
            </li>
            <li className="flex gap-2">
              <span className="text-accent" aria-hidden="true">&#x2022;</span>
              Expect a response within 2-3 weeks
            </li>
          </ul>
        </div>

        {/* Form */}
        <div className="mt-8">
          <SubmissionForm />
        </div>
      </div>
    </section>
  );
}
