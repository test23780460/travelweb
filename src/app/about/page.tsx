import Link from "next/link";
import HeroSection from "@/components/HeroSection";

export const metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <>
      <HeroSection
        title="About Shilo Travel"
        subtitle="A travel discovery and destination education platform for curious, respectful explorers."
        image="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1920&q=80"
        size="page"
      />

      <section className="section-padding">
        <div className="container-wide mx-auto max-w-3xl">
          <h2 className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
            Our Mission
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-stone-600">
            Our mission is to help people discover meaningful places, understand destinations more deeply, and travel with curiosity, respect, and confidence.
          </p>

          <div className="mt-12 space-y-8">
            <div>
              <h3 className="font-display text-xl font-semibold text-stone-900">What We Do</h3>
              <p className="mt-3 leading-relaxed text-stone-600">
                Shilo Travel is a destination discovery platform. We publish curated travel guides, practical resources, editorial stories, and work stay listings that help travelers explore the world more thoughtfully. We do not sell tickets, book hotels, or process travel purchases.
              </p>
            </div>

            <div>
              <h3 className="font-display text-xl font-semibold text-stone-900">What We Believe</h3>
              <p className="mt-3 leading-relaxed text-stone-600">
                Travel is most rewarding when it is informed, respectful, and curious. We believe in supporting local communities, traveling sustainably, and approaching every destination as a guest — not a consumer. Our work stay program connects travelers and hosts for deeper, more meaningful experiences.
              </p>
            </div>

            <div>
              <h3 className="font-display text-xl font-semibold text-stone-900">Who We Serve</h3>
              <p className="mt-3 leading-relaxed text-stone-600">
                We serve independent travelers, families, solo explorers, and property owners who want to share their land, skills, and communities. Whether you are researching your first international trip or listing a farm as a work stay, we are here to provide trustworthy information and clear expectations.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link href="/destinations" className="btn-primary">
              Explore Destinations
            </Link>
            <Link href="/contact" className="btn-secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
