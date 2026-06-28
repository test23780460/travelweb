"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import FilterBar, { FilterOption } from "@/components/FilterBar";
import WorkStayCard from "@/components/WorkStayCard";
import WorkStayTravelerForm from "@/components/WorkStayTravelerForm";
import WorkStayHostForm from "@/components/WorkStayHostForm";
import InfoDisclaimerBox from "@/components/InfoDisclaimerBox";
import { workStays, workStayCategories } from "@/data/workStays";

const workStayFilters: FilterOption[] = [
  { id: "location", label: "Location", options: ["Oaxaca Coast, Mexico", "Scottish Highlands, UK", "Kyoto, Japan", "Patagonia, Argentina", "Istria, Croatia", "Lao Cai, Vietnam"] },
  { id: "workType", label: "Type of work", options: ["Gardening & harvest help", "Groundskeeping & guest support", "Front desk & event support", "Ranch & animal care", "Olive harvest & preservation", "Garden education & maintenance"] },
  { id: "stayLength", label: "Stay length", options: ["1–2 weeks", "2–3 weeks", "2–4 weeks", "3–6 weeks", "4–8 weeks"] },
  { id: "category", label: "Accommodation type", options: workStayCategories },
  { id: "meals", label: "Meals included", options: ["All meals included", "Most meals included", "Breakfast and dinner included", "Breakfast provided"] },
  { id: "skillLevel", label: "Skill level", options: ["Beginner welcome", "Intermediate", "Physical fitness required"] },
];

const travelerBenefits = [
  "Affordable extended stays",
  "Cultural immersion",
  "Skill-building",
  "Slower travel",
  "Local connection",
  "Unique experiences",
];

const listingTiers = [
  {
    name: "Basic Listing",
    description: "A simple listing for hosts who want to share a work stay opportunity.",
    cta: "Request Basic Listing Info",
  },
  {
    name: "Featured Listing",
    description: "Enhanced visibility for hosts who want their opportunity highlighted.",
    cta: "Request Featured Listing Info",
  },
  {
    name: "Premium Partner Listing",
    description: "Priority placement and expanded storytelling for properties, retreats, and organizations.",
    cta: "Request Partner Info",
  },
];

export default function WorkStaysPage() {
  const [values, setValues] = useState<Record<string, string>>({});

  const filtered = useMemo(() => {
    return workStays.filter((ws) => {
      if (values.location && ws.location !== values.location) return false;
      if (values.workType && ws.workType !== values.workType) return false;
      if (values.stayLength && ws.stayLength !== values.stayLength) return false;
      if (values.category && ws.category !== values.category) return false;
      if (values.meals && ws.meals !== values.meals) return false;
      if (values.skillLevel && ws.skillLevel !== values.skillLevel) return false;
      return true;
    });
  }, [values]);

  return (
    <>
      <HeroSection
        title="Travel Deeper Through Work Stays"
        subtitle="Discover meaningful stays where travelers contribute their time and skills while connecting with hosts, landscapes, and communities."
        image="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80"
        primaryCta={{ label: "Find a Work Stay", href: "#featured" }}
        secondaryCta={{ label: "List Your Property", href: "#list-property" }}
      />

      {/* Explanation */}
      <section className="section-padding bg-white">
        <div className="container-wide mx-auto max-w-3xl text-center">
          <h2 className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
            What Is a Work Stay?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-stone-600">
            A work stay is a hosted travel opportunity where a traveler may exchange time, skills, or project help for a more immersive stay experience. Each opportunity is different, and expectations should be clearly discussed between the traveler and host.
          </p>
        </div>
      </section>

      {/* For Travelers */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
                For Travelers
              </h2>
              <ul className="mt-6 space-y-3">
                {travelerBenefits.map((b) => (
                  <li key={b} className="flex items-center gap-3 text-stone-600">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ocean-100 text-xs text-ocean-700">✓</span>
                    {b}
                  </li>
                ))}
              </ul>
              <Link href="#traveler-signup" className="btn-primary mt-8 inline-flex">
                Sign Up for Work Stay Opportunities
              </Link>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-soft">
              <Image
                src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80"
                alt="Traveler volunteering in a garden"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* For Hosts */}
      <section className="section-padding bg-white" id="list-property">
        <div className="container-wide">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-soft lg:order-1">
              <Image
                src="https://images.unsplash.com/photo-1500595046743-cd271d707f56?w=800&q=80"
                alt="Ranch property in open countryside"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="lg:order-2">
              <h2 className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
                For Hosts and Property Owners
              </h2>
              <p className="mt-4 leading-relaxed text-stone-600">
                Hosts can list their property, project, retreat, farm, lodge, garden, homestead, hostel, creative space, or community project as a work stay opportunity. Property owners can list their work stay opportunity for a fee — we&apos;ll provide listing details after review.
              </p>
              <Link href="#host-form" className="btn-primary mt-8 inline-flex">
                List Your Property as a Work Stay
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section-padding">
        <div className="container-wide">
          <h2 className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
            Work Stay Categories
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {workStayCategories.map((cat) => (
              <div key={cat} className="card p-5 text-center">
                <h3 className="font-medium text-stone-800">{cat}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search/Filter */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <h2 className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
            Find Opportunities
          </h2>
          <div className="mt-8">
            <FilterBar
              filters={workStayFilters}
              values={values}
              onChange={(id, value) => setValues({ ...values, [id]: value })}
            />
          </div>
        </div>
      </section>

      {/* Featured Work Stays */}
      <section className="section-padding" id="featured">
        <div className="container-wide">
          <h2 className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
            Featured Work Stays
          </h2>
          <p className="mt-2 text-sm text-stone-500">
            Example listings for illustration. Availability and details should be confirmed directly with hosts.
          </p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((ws) => (
              <WorkStayCard key={ws.id} workStay={ws} />
            ))}
          </div>
        </div>
      </section>

      {/* Traveler Form */}
      <section className="section-padding bg-white" id="traveler-signup">
        <div className="container-wide">
          <div className="mx-auto max-w-2xl">
            <h2 className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
              Sign Up for Work Stay Opportunities
            </h2>
            <p className="mt-2 text-stone-600">
              Join our interest list to hear about new work stay opportunities.
            </p>
            <div className="mt-8">
              <WorkStayTravelerForm />
            </div>
          </div>
        </div>
      </section>

      {/* Host Form */}
      <section className="section-padding" id="host-form">
        <div className="container-wide">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
              List Your Property as a Work Stay
            </h2>
            <p className="mt-2 text-stone-600">
              Submit your property for review. Our team will follow up with listing options.
            </p>
            <div className="mt-8">
              <WorkStayHostForm />
            </div>
          </div>
        </div>
      </section>

      {/* Listing Tiers */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <h2 className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl text-center">
            Listing Options
          </h2>
          <p className="mt-2 text-center text-stone-600">
            Request information about listing tiers — no checkout required.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {listingTiers.map((tier) => (
              <div key={tier.name} className="card flex flex-col p-6">
                <h3 className="font-display text-lg font-semibold text-stone-900">{tier.name}</h3>
                <p className="mt-3 flex-1 text-sm text-stone-600">{tier.description}</p>
                <Link href="/contact" className="btn-secondary mt-6 text-center text-sm">
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Safety */}
      <section className="section-padding">
        <div className="container-wide mx-auto max-w-3xl">
          <h2 className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
            Trust &amp; Safety
          </h2>
          <ul className="mt-6 space-y-3 text-stone-600">
            <li>• Travelers and hosts should communicate expectations clearly before any arrangement.</li>
            <li>• Agreements are made between the traveler and host, not through this website.</li>
            <li>• Users should verify all details before committing to a work stay.</li>
            <li>• Hosts should provide accurate descriptions of work, accommodation, and conditions.</li>
            <li>• Travelers should understand local rules, safety expectations, and work requirements.</li>
            <li>• This site does not guarantee placement, compensation, employment, safety, or availability.</li>
          </ul>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="section-padding bg-white">
        <div className="container-wide mx-auto max-w-3xl">
          <InfoDisclaimerBox title="Work Stay Disclaimer">
            This website provides work stay listings, interest forms, and informational resources only. It does not directly employ travelers, guarantee placement, manage compensation, verify every host claim, or act as a travel agency. Work stay arrangements are made between travelers and hosts unless otherwise stated in writing.
          </InfoDisclaimerBox>
        </div>
      </section>
    </>
  );
}
