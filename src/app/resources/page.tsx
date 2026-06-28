import HeroSection from "@/components/HeroSection";
import { resources } from "@/data/resources";

export const metadata = {
  title: "Resources",
};

const resourceDetails: Record<string, { content: string[] }> = {
  "planning-checklist": {
    content: [
      "Research your destination's entry requirements and customs",
      "Confirm passport validity (6+ months recommended)",
      "Create a rough itinerary with flexibility built in",
      "Notify your bank and set up travel alerts",
      "Download offline maps and translation tools",
      "Share your itinerary with a trusted contact",
    ],
  },
  "research-tools": {
    content: [
      "Official tourism board websites",
      "Local news sources and community forums",
      "Guidebooks and long-form travel journalism",
      "Cultural heritage and UNESCO resources",
      "Weather and seasonal climate data",
    ],
  },
  packing: {
    content: [
      "Climate-appropriate clothing in layers",
      "Universal adapter and backup power bank",
      "Copies of important documents (digital and physical)",
      "Basic first aid and any prescription medications",
      "Reusable water bottle and day pack",
    ],
  },
  safety: {
    content: [
      "Register with your country's travel advisory service",
      "Know local emergency numbers",
      "Keep valuables secure and minimize display",
      "Trust your instincts in unfamiliar situations",
      "Purchase appropriate travel insurance",
    ],
  },
  budget: {
    content: [
      "Estimate daily costs: accommodation, food, transport, activities",
      "Add 15–20% buffer for unexpected expenses",
      "Track spending with a simple spreadsheet or app",
      "Research local tipping customs",
      "Consider off-season travel for savings",
    ],
  },
  insurance: {
    content: [
      "Understand what your policy covers: medical, cancellation, belongings",
      "Check pre-existing condition clauses",
      "Verify adventure activity coverage if applicable",
      "Keep policy documents accessible offline",
      "Know how to file a claim before you need to",
    ],
  },
  "passport-visa": {
    content: [
      "Check passport expiration date well in advance",
      "Research visa requirements for your nationality",
      "Allow 4–8 weeks for visa processing",
      "Keep digital copies of passport and visa",
      "Understand transit visa rules for layovers",
    ],
  },
  accessibility: {
    content: [
      "Contact accommodations directly about specific needs",
      "Research accessible transport options",
      "Identify medical facilities near your destinations",
      "Pack any specialized equipment or medications",
      "Connect with disability travel communities for advice",
    ],
  },
  sustainable: {
    content: [
      "Choose direct flights when possible",
      "Support locally owned businesses",
      "Reduce single-use plastics",
      "Respect wildlife and natural habitats",
      "Learn about and honor local conservation efforts",
    ],
  },
  "work-stay-prep": {
    content: [
      "Clarify work hours, tasks, and expectations in writing",
      "Discuss accommodation, meals, and house rules upfront",
      "Research the location and local customs",
      "Have a backup plan and emergency contacts",
      "Understand that arrangements are between you and the host",
    ],
  },
  "host-guide": {
    content: [
      "Write honest, detailed descriptions of work and living conditions",
      "Set clear expectations for hours, skills, and behavior",
      "Provide accurate photos of accommodation and work areas",
      "Communicate house rules and safety information",
      "Respond promptly to traveler inquiries",
    ],
  },
  faq: {
    content: [
      "Q: Does this site process bookings? A: No. We provide information and listing opportunities only.",
      "Q: How do work stays work? A: Travelers and hosts arrange details directly after connecting through our platform.",
      "Q: Are listings verified? A: Listings are reviewed before publishing, but travelers should verify details independently.",
      "Q: How do I list my property? A: Submit through our host form. We'll follow up with listing options and fees.",
    ],
  },
};

export default function ResourcesPage() {
  return (
    <>
      <HeroSection
        title="Travel Resources"
        subtitle="Practical tools, checklists, and guides to help you plan thoughtful journeys."
        image="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1920&q=80"
        size="page"
      />

      <section className="section-padding">
        <div className="container-wide">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource) => {
              const anchor = resource.href.split("#")[1];
              const details = resourceDetails[anchor];
              return (
                <article key={resource.id} id={anchor} className="card scroll-mt-24 p-6">
                  <h2 className="font-display text-lg font-semibold text-stone-900">
                    {resource.title}
                  </h2>
                  <p className="mt-2 text-sm text-stone-600">{resource.description}</p>
                  {details && (
                    <ul className="mt-4 space-y-2">
                      {details.content.map((item) => (
                        <li key={item} className="text-sm text-stone-600">• {item}</li>
                      ))}
                    </ul>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
