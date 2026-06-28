"use client";

import { useMemo, useState } from "react";
import HeroSection from "@/components/HeroSection";
import FilterBar, { FilterOption } from "@/components/FilterBar";
import DestinationCard from "@/components/DestinationCard";
import { destinations } from "@/data/destinations";

const filters: FilterOption[] = [
  { id: "region", label: "Region", options: ["North America", "Europe", "Asia", "South America", "Africa", "Oceania"] },
  { id: "budget", label: "Budget", options: ["budget", "moderate", "luxury"] },
  { id: "climate", label: "Climate", options: ["Tropical", "Temperate", "Mediterranean", "Cold temperate", "Subtropical highland", "Arid mountain", "Temperate maritime"] },
  { id: "activity", label: "Activity", options: ["Beaches", "Mountains", "Cities", "Culture", "Food", "Nature", "Hiking", "Road trips", "Photography"] },
];

export default function DestinationsPage() {
  const [search, setSearch] = useState("");
  const [values, setValues] = useState<Record<string, string>>({});

  const filtered = useMemo(() => {
    return destinations.filter((d) => {
      if (search && !d.name.toLowerCase().includes(search.toLowerCase()) &&
          !d.location.toLowerCase().includes(search.toLowerCase())) {
        return false;
      }
      if (values.region && d.region !== values.region) return false;
      if (values.budget && d.budgetLevel !== values.budget) return false;
      if (values.climate && d.climate !== values.climate) return false;
      if (values.activity && !d.activities.includes(values.activity)) return false;
      return true;
    });
  }, [search, values]);

  return (
    <>
      <HeroSection
        title="Destinations"
        subtitle="Explore curated guides to remarkable places around the world."
        image="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
        size="page"
      />

      <section className="section-padding">
        <div className="container-wide">
          <FilterBar
            filters={filters}
            values={values}
            onChange={(id, value) => setValues({ ...values, [id]: value })}
            showSearch
            searchValue={search}
            onSearchChange={setSearch}
            searchPlaceholder="Search destinations..."
          />

          <p className="mt-6 text-sm text-stone-500">
            Showing {filtered.length} destination{filtered.length !== 1 ? "s" : ""}
          </p>

          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((d) => (
              <DestinationCard key={d.id} destination={d} ctaLabel="View Guide" />
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="mt-12 text-center text-stone-500">
              No destinations match your filters. Try adjusting your search.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
