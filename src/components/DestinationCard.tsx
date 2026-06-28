import Image from "next/image";
import Link from "next/link";
import { Destination } from "@/types";

interface DestinationCardProps {
  destination: Destination;
  ctaLabel?: string;
  variant?: "default" | "compact";
}

export default function DestinationCard({
  destination,
  ctaLabel = "Explore Destination",
  variant = "default",
}: DestinationCardProps) {
  return (
    <article className="card group flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={destination.image}
          alt={destination.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className={`flex flex-1 flex-col ${variant === "compact" ? "p-4" : "p-6"}`}>
        <p className="text-xs font-medium uppercase tracking-wider text-ocean-600">
          {destination.location}
        </p>
        <h3 className="mt-1 font-display text-xl font-semibold text-stone-900">
          {destination.name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">
          {destination.shortDescription}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {destination.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-sand-100 px-2.5 py-0.5 text-xs font-medium text-stone-600"
            >
              {tag}
            </span>
          ))}
        </div>
        {variant === "default" && (
          <p className="mt-3 text-xs text-stone-500">
            Best time: {destination.bestTimeToVisit}
          </p>
        )}
        <Link
          href={`/destinations/${destination.slug}`}
          className="mt-4 inline-flex text-sm font-semibold text-ocean-600 transition hover:text-ocean-800"
        >
          {ctaLabel} &rarr;
        </Link>
      </div>
    </article>
  );
}
