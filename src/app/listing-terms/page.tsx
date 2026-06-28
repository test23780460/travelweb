import HeroSection from "@/components/HeroSection";

export const metadata = { title: "Listing Terms" };

export default function ListingTermsPage() {
  return (
    <>
      <HeroSection title="Listing Terms" size="page" overlay={false} />
      <section className="section-padding">
        <div className="container-wide mx-auto max-w-3xl">
          <p className="text-stone-600 leading-relaxed">
            These terms apply to property owners and hosts who submit work stay listings on Shilo Travel.
          </p>
          <h2 className="mt-8 font-display text-xl font-semibold text-stone-900">Listing Review</h2>
          <p className="mt-3 text-stone-600 leading-relaxed">
            All listings are reviewed before publication. We reserve the right to decline or remove listings that do not meet our standards for accuracy, safety, and clarity.
          </p>
          <h2 className="mt-8 font-display text-xl font-semibold text-stone-900">Listing Fees</h2>
          <p className="mt-3 text-stone-600 leading-relaxed">
            Listing fees, visibility options, and placement details are provided after submission. Fees are separate from any arrangements between hosts and travelers.
          </p>
          <h2 className="mt-8 font-display text-xl font-semibold text-stone-900">Host Responsibilities</h2>
          <p className="mt-3 text-stone-600 leading-relaxed">
            Hosts must provide accurate descriptions of work requirements, accommodation, meals, safety conditions, and house rules. Hosts are solely responsible for their arrangements with travelers.
          </p>
        </div>
      </section>
    </>
  );
}
