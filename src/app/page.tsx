import Image from "next/image";
import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import HomeSearchFilter from "@/components/HomeSearchFilter";
import DestinationCard from "@/components/DestinationCard";
import StoryCard from "@/components/StoryCard";
import NewsletterSignup from "@/components/NewsletterSignup";
import {
  featuredDestinations,
  hiddenGems,
  seasonalDestinations,
} from "@/data/destinations";
import { stories } from "@/data/stories";
import { resources } from "@/data/resources";

const valueCards = [
  {
    title: "Curated destination insights",
    description:
      "Thoughtful guides that go beyond top-10 lists — real context, local nuance, and practical wisdom.",
    icon: "🗺️",
  },
  {
    title: "Practical travel resources",
    description:
      "Checklists, planning tools, and safety guidance to help you travel with confidence.",
    icon: "📋",
  },
  {
    title: "Work stay opportunities",
    description:
      "Connect with hosts for immersive stays where you contribute skills and experience a place deeply.",
    icon: "🏡",
  },
  {
    title: "Respectful and informed travel",
    description:
      "We champion curiosity, cultural respect, and sustainable choices in every destination.",
    icon: "🌿",
  },
];

const interests = [
  "Beaches", "Mountains", "Cities", "Culture", "Food", "Nature",
  "Family travel", "Solo travel", "Road trips", "Remote escapes",
  "Budget travel", "Luxury inspiration",
];

export default function HomePage() {
  return (
    <>
      <HeroSection
        title="Discover Places Worth Remembering"
        subtitle="Explore destination guides, travel resources, hidden gems, and meaningful work stay opportunities."
        image="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=80"
        primaryCta={{ label: "Explore Destinations", href: "/destinations" }}
        secondaryCta={{ label: "View Work Stays", href: "/work-stays" }}
      />

      {/* Search/Filter */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-semibold text-stone-900 sm:text-4xl">
              Find Your Next Destination
            </h2>
            <p className="mt-3 text-stone-600">
              Filter by region, travel style, season, and more to discover places that match your interests.
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-5xl">
            <HomeSearchFilter />
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-semibold text-stone-900 sm:text-4xl">
                Featured Destinations
              </h2>
              <p className="mt-2 text-stone-600">
                Handpicked places worth exploring in depth.
              </p>
            </div>
            <Link href="/destinations" className="text-sm font-semibold text-ocean-600 hover:text-ocean-800">
              View all destinations &rarr;
            </Link>
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featuredDestinations.map((d) => (
              <DestinationCard key={d.id} destination={d} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Explore With Us */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-semibold text-stone-900 sm:text-4xl">
              Why Explore With Us
            </h2>
            <p className="mt-3 text-stone-600">
              More than a directory — a platform built for curious, respectful travelers.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {valueCards.map((card) => (
              <div key={card.title} className="card p-6">
                <span className="text-3xl" aria-hidden="true">{card.icon}</span>
                <h3 className="mt-4 font-display text-lg font-semibold text-stone-900">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Travel by Interest */}
      <section className="section-padding">
        <div className="container-wide">
          <h2 className="font-display text-3xl font-semibold text-stone-900 sm:text-4xl">
            Travel by Interest
          </h2>
          <p className="mt-2 text-stone-600">
            Start with what inspires you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {interests.map((interest) => (
              <Link
                key={interest}
                href={`/destinations?interest=${encodeURIComponent(interest)}`}
                className="rounded-full border border-stone-200 bg-white px-5 py-2.5 text-sm font-medium text-stone-700 shadow-card transition hover:border-ocean-300 hover:bg-ocean-50 hover:text-ocean-800"
              >
                {interest}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best Places This Season */}
      <section className="section-padding bg-gradient-to-b from-sky-100/50 to-sand-50">
        <div className="container-wide">
          <h2 className="font-display text-3xl font-semibold text-stone-900 sm:text-4xl">
            Best Places This Season
          </h2>
          <p className="mt-2 text-stone-600">
            Destinations shining right now.
          </p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {seasonalDestinations.map((d) => (
              <DestinationCard key={d.id} destination={d} variant="compact" />
            ))}
          </div>
        </div>
      </section>

      {/* Hidden Gems */}
      <section className="section-padding bg-stone-900 text-white">
        <div className="container-wide">
          <div className="max-w-2xl">
            <span className="text-sm font-medium uppercase tracking-wider text-sunset-400">
              Off the beaten path
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
              Hidden Gems
            </h2>
            <p className="mt-3 text-stone-300">
              Lesser-known destinations for travelers who want something different.
            </p>
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {hiddenGems.map((d) => (
              <DestinationCard key={d.id} destination={d} />
            ))}
          </div>
        </div>
      </section>

      {/* Work Stays Feature */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-semibold text-stone-900 sm:text-4xl">
                Travel Deeper Through Work Stays
              </h2>
              <p className="mt-4 text-stone-600 leading-relaxed">
                Work stays help travelers connect more deeply with places while helping hosts share their property, project, or land. Exchange skills and time for a more immersive stay experience.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/work-stays" className="btn-primary">
                  Find a Work Stay
                </Link>
                <Link href="/work-stays#list-property" className="btn-secondary">
                  List Your Property
                </Link>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-soft">
              <Image
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80"
                alt="Travelers working on a farm at sunset"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Resources Preview */}
      <section className="section-padding">
        <div className="container-wide">
          <h2 className="font-display text-3xl font-semibold text-stone-900 sm:text-4xl">
            Travel Resources
          </h2>
          <p className="mt-2 text-stone-600">
            Practical tools to plan your journey.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {resources.slice(0, 5).map((r) => (
              <Link
                key={r.id}
                href={r.href}
                className="card p-5 transition hover:border-ocean-200"
              >
                <h3 className="font-semibold text-stone-900">{r.title}</h3>
                <p className="mt-1 text-sm text-stone-600">{r.description}</p>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/resources" className="text-sm font-semibold text-ocean-600 hover:text-ocean-800">
              View all resources &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Stories */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-semibold text-stone-900 sm:text-4xl">
                Latest Stories
              </h2>
              <p className="mt-2 text-stone-600">
                Destination spotlights, photo essays, and traveler perspectives.
              </p>
            </div>
            <Link href="/stories" className="text-sm font-semibold text-ocean-600 hover:text-ocean-800">
              Read all stories &rarr;
            </Link>
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stories.slice(0, 4).map((s) => (
              <StoryCard key={s.id} story={s} />
            ))}
          </div>
        </div>
      </section>

      <NewsletterSignup />
    </>
  );
}
