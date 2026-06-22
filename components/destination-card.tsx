import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Destination } from "@/lib/data";

export function DestinationCard({
  destination,
  priority = false
}: {
  destination: Destination;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className="group block focus-visible:rounded-lg"
      aria-label={`Explore ${destination.name}, ${destination.country}`}
    >
      <article className="overflow-hidden rounded-lg bg-white shadow-soft transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:shadow-gold">
        <div className="relative aspect-[4/5] overflow-hidden bg-porcelain sm:aspect-[5/6]">
          <Image
            src={destination.image}
            alt={destination.alt}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition duration-1000 ease-out group-hover:scale-[1.055]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-graphite/60 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/75">
              {destination.country}
            </p>
            <div className="mt-2 flex items-end justify-between gap-4">
              <h3 className="font-serif text-3xl font-medium">
                {destination.name}
              </h3>
              <ArrowUpRight
                className="h-5 w-5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
        <div className="p-5">
          <p className="text-sm leading-6 text-muted-foreground">
            {destination.description}
          </p>
        </div>
      </article>
    </Link>
  );
}
