import HeroSection from "@/components/HeroSection";
import StoryCard from "@/components/StoryCard";
import { stories } from "@/data/stories";

export const metadata = {
  title: "Stories",
};

const categories = [
  "Destination spotlights",
  "Photo essays",
  "Local interviews",
  "Traveler stories",
  "Host stories",
  "Cultural features",
  "Why this place matters",
];

export default function StoriesPage() {
  return (
    <>
      <HeroSection
        title="Stories"
        subtitle="Destination spotlights, photo essays, interviews, and the people and places that make travel meaningful."
        image="https://images.unsplash.com/photo-1476514525535-07fb3b4d5cc5?w=1920&q=80"
        size="page"
      />

      <section className="section-padding">
        <div className="container-wide">
          <div className="mb-10 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <span
                key={cat}
                className="rounded-full border border-stone-200 bg-white px-4 py-2 text-xs font-medium text-stone-600"
              >
                {cat}
              </span>
            ))}
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {stories.map((story) => (
              <div key={story.id} id={story.slug}>
                <StoryCard story={story} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
