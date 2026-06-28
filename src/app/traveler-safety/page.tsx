import HeroSection from "@/components/HeroSection";
import InfoDisclaimerBox from "@/components/InfoDisclaimerBox";

export const metadata = { title: "Traveler Safety" };

export default function TravelerSafetyPage() {
  return (
    <>
      <HeroSection title="Traveler Safety" size="page" overlay={false} />
      <section className="section-padding">
        <div className="container-wide mx-auto max-w-3xl space-y-8">
          <p className="text-stone-600 leading-relaxed">
            Your safety is important. While we strive to provide trustworthy information, travelers are responsible for their own safety decisions.
          </p>

          <div>
            <h2 className="font-display text-xl font-semibold text-stone-900">Before You Travel</h2>
            <ul className="mt-3 space-y-2 text-stone-600">
              <li>• Research destination safety advisories from official government sources</li>
              <li>• Purchase appropriate travel and health insurance</li>
              <li>• Share your itinerary with a trusted contact</li>
              <li>• Register with your embassy if recommended</li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-stone-900">Work Stay Safety</h2>
            <ul className="mt-3 space-y-2 text-stone-600">
              <li>• Verify host details and listing accuracy before committing</li>
              <li>• Discuss work expectations, hours, and living conditions in writing</li>
              <li>• Have a backup plan and emergency contacts</li>
              <li>• Trust your instincts — leave if you feel unsafe</li>
            </ul>
          </div>

          <InfoDisclaimerBox>
            Shilo Travel does not guarantee the safety, accuracy, or availability of any destination, listing, or host. Work stay arrangements are made between travelers and hosts. Always exercise independent judgment.
          </InfoDisclaimerBox>
        </div>
      </section>
    </>
  );
}
