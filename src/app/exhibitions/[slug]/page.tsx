import type { Metadata } from "next";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const title = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return {
    title,
    description: `Details about the exhibition: ${title}.`,
  };
}

export default async function ExhibitionPage({
  params,
}: {
  params: Params;
}) {
  const { slug } = await params;
  const title = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <section className="px-4 py-12 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1024px]">
        <a
          href="/exhibitions"
          className="text-sm text-gray transition-colors hover:text-accent"
        >
          &larr; Back to Exhibitions
        </a>
        <h1 className="mt-6 font-heading text-3xl font-bold text-black md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-gray">
          Exhibition details will be displayed here.
        </p>
      </div>
    </section>
  );
}
