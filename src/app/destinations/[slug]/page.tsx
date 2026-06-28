import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { destinations, getDestinationBySlug } from "@/data/destinations";
import DestinationCard from "@/components/DestinationCard";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) notFound();

  const related = destinations
    .filter((d) => d.id !== destination.id && d.region === destination.region)
    .slice(0, 3);

  return (
    <>
      <section className="relative min-h-[50vh]">
        <Image
          src={destination.image}
          alt={destination.name}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/30 to-transparent" />
        <div className="container-wide relative z-10 flex min-h-[50vh] flex-col justify-end px-4 pb-12 sm:px-6 lg:px-8">
          <p className="text-sm font-medium uppercase tracking-wider text-ocean-200">
            {destination.location}
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-white sm:text-5xl">
            {destination.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-stone-200">
            {destination.shortDescription}
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h2 className="font-display text-2xl font-semibold text-stone-900">Why Visit</h2>
                <p className="mt-3 leading-relaxed text-stone-600">{destination.whyVisit}</p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold text-stone-900">Things to See and Do</h2>
                <ul className="mt-3 list-inside list-disc space-y-2 text-stone-600">
                  {destination.thingsToDo.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold text-stone-900">Local Culture &amp; Etiquette</h2>
                <p className="mt-3 leading-relaxed text-stone-600">{destination.cultureEtiquette}</p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold text-stone-900">Food &amp; Drink Highlights</h2>
                <ul className="mt-3 list-inside list-disc space-y-2 text-stone-600">
                  {destination.foodHighlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold text-stone-900">Nature &amp; Outdoor Activities</h2>
                <ul className="mt-3 list-inside list-disc space-y-2 text-stone-600">
                  {destination.natureActivities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold text-stone-900">Practical Tips</h2>
                <ul className="mt-3 list-inside list-disc space-y-2 text-stone-600">
                  {destination.practicalTips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold text-stone-900">Photo Gallery</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {destination.gallery.map((img, i) => (
                    <div key={i} className="relative aspect-[4/3] overflow-hidden rounded-xl">
                      <Image src={img} alt={`${destination.name} photo ${i + 1}`} fill className="object-cover" sizes="33vw" />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold text-stone-900">Map Preview</h2>
                <div className="mt-4 flex aspect-[16/9] items-center justify-center rounded-xl border-2 border-dashed border-stone-200 bg-sand-100 text-stone-500">
                  Interactive map coming soon — {destination.location}
                </div>
              </div>
            </div>

            <aside className="space-y-6">
              <div className="card p-6">
                <h3 className="font-semibold text-stone-900">At a Glance</h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="font-medium text-stone-500">Best time to visit</dt>
                    <dd className="text-stone-800">{destination.bestTimeToVisit}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-stone-500">Suggested stay</dt>
                    <dd className="text-stone-800">{destination.suggestedStay}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-stone-500">Budget</dt>
                    <dd className="text-stone-800">{destination.budgetExpectations}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-stone-500">Climate</dt>
                    <dd className="text-stone-800">{destination.weatherOverview}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-stone-500">Safety</dt>
                    <dd className="text-stone-800">{destination.safetyNotes}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-stone-500">Accessibility</dt>
                    <dd className="text-stone-800">{destination.accessibilityNotes}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-stone-500">Transportation</dt>
                    <dd className="text-stone-800">{destination.transportation}</dd>
                  </div>
                </dl>
                <div className="mt-4 flex flex-wrap gap-2">
                  {destination.travelStyles.map((style) => (
                    <span key={style} className="rounded-full bg-sand-100 px-2.5 py-0.5 text-xs text-stone-600">
                      {style}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button type="button" className="btn-secondary w-full">
                  Save This Destination
                </button>
                <Link href="/destinations" className="btn-primary w-full text-center">
                  Explore Similar Places
                </Link>
                <Link href="/contact" className="btn-secondary w-full text-center">
                  Request More Info
                </Link>
              </div>
            </aside>
          </div>

          {related.length > 0 && (
            <div className="mt-16">
              <h2 className="font-display text-2xl font-semibold text-stone-900">Nearby Destinations</h2>
              <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((d) => (
                  <DestinationCard key={d.id} destination={d} ctaLabel="View Guide" />
                ))}
              </div>
            </div>
          )}

          <div className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-stone-900">Related Guides</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/guides" className="rounded-full bg-ocean-50 px-4 py-2 text-sm font-medium text-ocean-700 hover:bg-ocean-100">
                Cultural etiquette guides
              </Link>
              <Link href="/guides" className="rounded-full bg-ocean-50 px-4 py-2 text-sm font-medium text-ocean-700 hover:bg-ocean-100">
                Packing guides
              </Link>
              <Link href="/guides" className="rounded-full bg-ocean-50 px-4 py-2 text-sm font-medium text-ocean-700 hover:bg-ocean-100">
                Safety resources
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
