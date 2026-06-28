import HeroSection from "@/components/HeroSection";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <HeroSection title="Privacy Policy" size="page" overlay={false} />
      <section className="section-padding">
        <div className="container-wide mx-auto max-w-3xl prose prose-stone">
          <p className="text-stone-600 leading-relaxed">
            Shilo Travel respects your privacy. This policy describes how we collect, use, and protect information when you use our website, including when you sign up for newsletters or submit interest forms.
          </p>
          <h2 className="mt-8 font-display text-xl font-semibold text-stone-900">Information We Collect</h2>
          <p className="mt-3 text-stone-600 leading-relaxed">
            We may collect information you provide directly, such as your name, email address, phone number, and messages submitted through our contact or work stay forms.
          </p>
          <h2 className="mt-8 font-display text-xl font-semibold text-stone-900">How We Use Information</h2>
          <p className="mt-3 text-stone-600 leading-relaxed">
            We use your information to respond to inquiries, share relevant travel content and work stay updates, improve our services, and comply with legal obligations.
          </p>
          <h2 className="mt-8 font-display text-xl font-semibold text-stone-900">Data Sharing</h2>
          <p className="mt-3 text-stone-600 leading-relaxed">
            We do not sell your personal information. We may share data with service providers who assist in operating our website, subject to confidentiality agreements.
          </p>
          <h2 className="mt-8 font-display text-xl font-semibold text-stone-900">Contact</h2>
          <p className="mt-3 text-stone-600 leading-relaxed">
            For privacy-related questions, please contact us through our Contact page.
          </p>
        </div>
      </section>
    </>
  );
}
