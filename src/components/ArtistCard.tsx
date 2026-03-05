import Image from "next/image";
import Link from "next/link";

export interface ArtistCardProps {
  name: string;
  slug: string;
  medium: string;
  image: string;
}

export default function ArtistCard({ name, slug, medium, image }: ArtistCardProps) {
  return (
    <Link
      href={`/artists/${slug}`}
      className="group block rounded-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
    >
      <div className="relative aspect-square overflow-hidden rounded-lg bg-border">
        <Image
          src={image}
          alt={`Artwork by ${name}`}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
      </div>
      <div className="mt-4">
        <h3 className="font-heading text-xl font-semibold text-black">
          {name}
        </h3>
        <p className="mt-1 text-sm text-gray">{medium}</p>
      </div>
    </Link>
  );
}

export function ArtistCardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-square rounded-lg bg-border" />
      <div className="mt-4 space-y-2">
        <div className="h-5 w-3/4 rounded bg-border" />
        <div className="h-4 w-1/2 rounded bg-border" />
      </div>
    </div>
  );
}
