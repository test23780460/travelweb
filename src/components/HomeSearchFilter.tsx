"use client";

import { useState } from "react";
import FilterBar, { FilterOption } from "@/components/FilterBar";

const homeFilters: FilterOption[] = [
  {
    id: "region",
    label: "Region",
    options: ["North America", "Europe", "Asia", "South America", "Africa", "Oceania"],
  },
  {
    id: "travelStyle",
    label: "Travel style",
    options: ["Slow travel", "Adventure", "Cultural immersion", "Road trip", "Remote escape", "Food-focused"],
  },
  {
    id: "season",
    label: "Season",
    options: ["Spring", "Summer", "Fall", "Winter"],
  },
  {
    id: "budget",
    label: "Budget level",
    options: ["Budget", "Moderate", "Luxury"],
  },
  {
    id: "activities",
    label: "Activities",
    options: ["Beaches", "Mountains", "Cities", "Culture", "Food", "Nature", "Hiking", "Road trips"],
  },
  {
    id: "climate",
    label: "Climate",
    options: ["Tropical", "Temperate", "Mediterranean", "Cold temperate", "Arid mountain"],
  },
  {
    id: "accessibility",
    label: "Accessibility",
    options: ["Good in city areas", "Generally good", "Moderate terrain", "Varied terrain", "Challenging terrain"],
  },
];

export default function HomeSearchFilter() {
  const [values, setValues] = useState<Record<string, string>>({});

  return (
    <FilterBar
      filters={homeFilters}
      values={values}
      onChange={(id, value) => setValues({ ...values, [id]: value })}
    />
  );
}
