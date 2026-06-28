import HeroSection from "@/components/HeroSection";

export const metadata = { title: "Terms of Use" };

export default function TermsPage() {
  return (
    <>
      <HeroSection title="Terms of Use" size="page" overlay={false} />
      <section className="section-padding">
        <div className="container-wide mx-auto max-w-3xl">
          <p className="text-stone-600 leading-relaxed">
            By using Shilo Travel, you agree to these terms. Please read them carefully.
          </p>
          <h2 className="mt-8 font-display text-xl font-semibold text-stone-900">Use of Content</h2>
          <p className="mt-3 text-stone-600 leading-relaxed">
            All content on this website is for informational purposes. You may not reproduce, distribute, or commercially exploit our content without written permission.
          </p>
          <h2 className="mt-8 font-display text-xl font-semibold text-stone-900">No Booking Services</h2>
          <p className="mt-3 text-stone-600 leading-relaxed">
            Shilo Travel does not process travel bookings, ticket purchases, hotel reservations, rentals, cruises, flights, or transportation reservations. Any travel arrangements are made independently by users.
          </p>
          <h2 className="mt-8 font-display text-xl font-semibold text-stone-900">Disclaimer</h2>
          <p className="mt-3 text-stone-600 leading-relaxed">
            Information is provided as-is without warranty. Travel conditions, regulations, and availability change. Always verify details independently before making travel decisions.
          </p>
        </div>
      </section>
    </>
  );
}
