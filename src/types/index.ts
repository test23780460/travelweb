export interface Destination {
  id: string;
  slug: string;
  name: string;
  location: string;
  region: string;
  country: string;
  description: string;
  shortDescription: string;
  image: string;
  tags: string[];
  travelStyles: string[];
  bestTimeToVisit: string;
  season: string[];
  budgetLevel: "budget" | "moderate" | "luxury";
  activities: string[];
  climate: string;
  accessibility: string[];
  whyVisit: string;
  thingsToDo: string[];
  cultureEtiquette: string;
  foodHighlights: string[];
  natureActivities: string[];
  weatherOverview: string;
  suggestedStay: string;
  budgetExpectations: string;
  safetyNotes: string;
  accessibilityNotes: string;
  transportation: string;
  nearbyDestinations: string[];
  gallery: string[];
  practicalTips: string[];
  featured?: boolean;
  hiddenGem?: boolean;
  seasonal?: boolean;
}

export interface Guide {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  readTime: string;
}

export interface Story {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  readTime: string;
  image: string;
}

export interface WorkStay {
  id: string;
  slug: string;
  name: string;
  location: string;
  image: string;
  workType: string;
  stayLength: string;
  accommodation: string;
  meals: string;
  skillLevel: string;
  category: string;
  description: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  href: string;
}
