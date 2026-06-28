import HeroSection from "@/components/HeroSection";
import GuideCard from "@/components/GuideCard";
import { guides, guideCategories } from "@/data/guides";

export const metadata = {
  title: "Travel Guides",
};

export default function GuidesPage() {
  return (
    <>
      <HeroSection
        title="Travel Guides"
        subtitle="Editorial guides to help you plan, pack, and travel with confidence and respect."
        image="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=80"
        size="page"
      />

      <section className="section-padding">
        <div className="container-wide">
          <div className="mb-12 flex flex-wrap gap-2">
            {guideCategories.map((cat) => (
              <span
                key={cat}
                className="rounded-full border border-stone-200 bg-white px-4 py-2 text-xs font-medium text-stone-600"
              >
                {cat}
              </span>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((guide) => (
              <div key={guide.id} id={guide.slug}>
                <GuideCard guide={guide} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
