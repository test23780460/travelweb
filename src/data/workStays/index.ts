import { WorkStay } from "@/types";

export const workStayCategories = [
  "Farms",
  "Eco-retreats",
  "Hostels",
  "Ranches",
  "Homesteads",
  "Gardens",
  "Lodges",
  "Creative spaces",
  "Camps",
  "Restoration projects",
  "Community projects",
];

export const workStays: WorkStay[] = [
  {
    id: "1",
    slug: "coastal-organic-farm",
    name: "Coastal Organic Farm",
    location: "Oaxaca Coast, Mexico",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
    workType: "Gardening & harvest help",
    stayLength: "2–4 weeks",
    accommodation: "Shared casita with private room",
    meals: "Most meals included (vegetarian-friendly)",
    skillLevel: "Beginner welcome",
    category: "Farms",
    description:
      "A small organic farm near the coast seeking help with planting, harvesting, and farm-to-table meal prep.",
  },
  {
    id: "2",
    slug: "highland-retreat-center",
    name: "Highland Wellness Retreat",
    location: "Scottish Highlands, UK",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    workType: "Groundskeeping & guest support",
    stayLength: "3–6 weeks",
    accommodation: "Private room in lodge",
    meals: "Breakfast and dinner included",
    skillLevel: "Intermediate",
    category: "Eco-retreats",
    description:
      "A wellness retreat seeking thoughtful travelers to assist with gardens, trails, and light hospitality tasks.",
  },
  {
    id: "3",
    slug: "kyoto-creative-hostel",
    name: "Kyoto Creative Hostel",
    location: "Kyoto, Japan",
    image:
      "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?w=800&q=80",
    workType: "Front desk & event support",
    stayLength: "4–8 weeks",
    accommodation: "Dorm or semi-private room",
    meals: "Breakfast provided",
    skillLevel: "Beginner welcome",
    category: "Hostels",
    description:
      "A design-forward hostel welcoming travelers to help with guest check-in, cultural events, and social media.",
  },
  {
    id: "4",
    slug: "patagonia-ranch",
    name: "Estancia Patagonia Ranch",
    location: "Patagonia, Argentina",
    image:
      "https://images.unsplash.com/photo-1500595046743-cd271d707f56?w=800&q=80",
    workType: "Ranch & animal care",
    stayLength: "2–3 weeks",
    accommodation: "Bunkhouse on property",
    meals: "All meals included",
    skillLevel: "Physical fitness required",
    category: "Ranches",
    description:
      "A working estancia seeking help with livestock, fencing, and seasonal ranch tasks in a remote setting.",
  },
  {
    id: "5",
    slug: "istrian-olive-homestead",
    name: "Istrian Olive Homestead",
    location: "Istria, Croatia",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
    workType: "Olive harvest & preservation",
    stayLength: "1–2 weeks",
    accommodation: "Guest cottage",
    meals: "Most meals included",
    skillLevel: "Beginner welcome",
    category: "Homesteads",
    description:
      "Family homestead seeking seasonal help with olive harvest, preserving, and light property maintenance.",
  },
  {
    id: "6",
    slug: "sapa-community-garden",
    name: "Sapa Community Garden Project",
    location: "Lao Cai, Vietnam",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
    workType: "Garden education & maintenance",
    stayLength: "2–4 weeks",
    accommodation: "Homestay with local family",
    meals: "All meals included",
    skillLevel: "Beginner welcome",
    category: "Community projects",
    description:
      "A community-led garden project teaching sustainable growing practices and supporting local schools.",
  },
];
