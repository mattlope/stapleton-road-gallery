import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Stapleton Road Gallery. Reach us for inquiries, press, partnerships, or general questions.",
};

export default function ContactPage() {
  return (
    <section className="px-4 py-12 md:px-8 md:py-24">
      <div className="mx-auto max-w-[768px]">
        <h1 className="font-heading text-3xl font-bold text-black md:text-5xl">
          Contact Us
        </h1>
        <p className="mt-4 max-w-[65ch] text-lg text-gray">
          Have questions about our programs, interested in partnerships, or
          want to learn more? We&apos;d love to hear from you.
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_280px]">
          {/* Form */}
          <ContactForm />

          {/* Sidebar info */}
          <div className="space-y-8">
            <div>
              <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-charcoal">
                Visit Us
              </h3>
              <p className="mt-2 text-sm text-gray">
                123 Stapleton Road
                <br />
                Suite 200
                <br />
                City, State 00000
              </p>
            </div>
            <div>
              <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-charcoal">
                Hours
              </h3>
              <p className="mt-2 text-sm text-gray">
                Tuesday – Saturday: 11am – 6pm
                <br />
                Sunday: 12pm – 5pm
                <br />
                Monday: Closed
              </p>
            </div>
            <div>
              <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-charcoal">
                Email
              </h3>
              <div className="mt-2 space-y-1 text-sm">
                <p>
                  <span className="text-gray">General: </span>
                  <a href="mailto:hello@stapletonroadgallery.org" className="text-accent hover:text-accent-hover">
                    hello@stapletonroadgallery.org
                  </a>
                </p>
                <p>
                  <span className="text-gray">Press: </span>
                  <a href="mailto:press@stapletonroadgallery.org" className="text-accent hover:text-accent-hover">
                    press@stapletonroadgallery.org
                  </a>
                </p>
                <p>
                  <span className="text-gray">Submissions: </span>
                  <a href="mailto:submissions@stapletonroadgallery.org" className="text-accent hover:text-accent-hover">
                    submissions@stapletonroadgallery.org
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
