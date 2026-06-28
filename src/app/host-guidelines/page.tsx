import HeroSection from "@/components/HeroSection";

export const metadata = { title: "Host Guidelines" };

export default function HostGuidelinesPage() {
  return (
    <>
      <HeroSection title="Host Guidelines" size="page" overlay={false} />
      <section className="section-padding">
        <div className="container-wide mx-auto max-w-3xl">
          <p className="text-stone-600 leading-relaxed">
            Guidelines for hosts listing work stay opportunities on Shilo Travel.
          </p>
          <ul className="mt-6 space-y-4 text-stone-600">
            <li>• Provide honest, detailed descriptions of work tasks, hours, and expectations.</li>
            <li>• Clearly describe accommodation, meals, and shared facilities.</li>
            <li>• Communicate house rules, safety information, and local regulations.</li>
            <li>• Respond to traveler inquiries in a timely and respectful manner.</li>
            <li>• Do not misrepresent the nature of work, compensation, or living conditions.</li>
            <li>• Ensure a safe environment and disclose any known hazards.</li>
            <li>• Respect traveler privacy and personal boundaries.</li>
          </ul>
        </div>
      </section>
    </>
  );
}
