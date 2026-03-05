// TODO: Build full footer component
// - Navigation links
// - Social media icons
// - 501(c)(3) messaging
// - Newsletter signup

export default function Footer() {
  return (
    <footer className="border-t border-border bg-white px-4 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <h3 className="font-heading text-lg font-bold">
              STAPLETON ROAD GALLERY
            </h3>
            <p className="mt-2 text-sm text-gray">
              Supporting underrepresented artists through exhibitions, funding,
              and community.
            </p>
          </div>
          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-widest">
              Navigate
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-gray">
              <li><a href="/artists" className="transition-colors hover:text-accent">Artists</a></li>
              <li><a href="/exhibitions" className="transition-colors hover:text-accent">Exhibitions</a></li>
              <li><a href="/events" className="transition-colors hover:text-accent">Events</a></li>
              <li><a href="/about" className="transition-colors hover:text-accent">About</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-widest">
              Get Involved
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-gray">
              <li><a href="/support" className="transition-colors hover:text-accent">Donate</a></li>
              <li><a href="/submit" className="transition-colors hover:text-accent">Submit Your Work</a></li>
              <li><a href="/contact" className="transition-colors hover:text-accent">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-widest">
              Connect
            </h4>
            <p className="mt-3 text-sm text-gray">
              {/* TODO: Add social media links */}
              Follow us on social media
            </p>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-6 text-center text-xs text-gray">
          <p>
            &copy; {new Date().getFullYear()} Stapleton Road Gallery. 501(c)(3)
            non-profit organization. All donations are tax-deductible.
          </p>
        </div>
      </div>
    </footer>
  );
}
