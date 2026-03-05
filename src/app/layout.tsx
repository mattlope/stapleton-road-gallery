import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Stapleton Road Gallery | Supporting Underrepresented Artists",
    template: "%s | Stapleton Road Gallery",
  },
  description:
    "Non-profit art gallery providing opportunities, resources, and exhibition space for underrepresented artists.",
  keywords: [
    "art gallery",
    "underrepresented artists",
    "non-profit gallery",
    "emerging artists",
    "contemporary art",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://stapletonroadgallery.org",
    siteName: "Stapleton Road Gallery",
    title: "Stapleton Road Gallery | Supporting Underrepresented Artists",
    description:
      "Non-profit art gallery providing opportunities, resources, and exhibition space for underrepresented artists.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stapleton Road Gallery",
    description:
      "Supporting underrepresented artists through exhibitions, funding, and community.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ArtGallery",
              name: "Stapleton Road Gallery",
              description:
                "Non-profit art gallery supporting underrepresented artists through exhibitions, funding, and community.",
              url: "https://stapletonroadgallery.org",
              nonprofitStatus: "501(c)(3)",
              address: {
                "@type": "PostalAddress",
                streetAddress: "123 Stapleton Road, Suite 200",
              },
              openingHoursSpecification: [
                { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "11:00", closes: "18:00" },
                { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "12:00", closes: "17:00" },
              ],
            }),
          }}
        />
      </head>
      <body className="antialiased">
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <Navigation />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
