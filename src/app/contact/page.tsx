import HeroSection from "@/components/HeroSection";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact",
};

const inquiryPaths = [
  {
    title: "General questions",
    description: "Questions about our platform, content, or how to get started.",
    type: "General questions",
  },
  {
    title: "Destination suggestions",
    description: "Recommend a destination or share local insights we should feature.",
    type: "Destination suggestions",
  },
  {
    title: "Partnership inquiries",
    description: "Tourism boards, brands, and organizations interested in collaborating.",
    type: "Partnership inquiries",
  },
  {
    title: "Work stay traveler support",
    description: "Questions about finding or preparing for work stay opportunities.",
    type: "Work stay traveler support",
  },
  {
    title: "Host/property listing inquiries",
    description: "Learn about listing your property as a work stay opportunity.",
    type: "Host/property listing inquiries",
  },
  {
    title: "Media or press inquiries",
    description: "Press, interviews, and media-related requests.",
    type: "Media or press inquiries",
  },
];

export default function ContactPage() {
  return (
    <>
      <HeroSection
        title="Contact Us"
        subtitle="We'd love to hear from you. Choose an inquiry path below or send us a message."
        image="https://images.unsplash.com/photo-1423666639043-f560bc1df404?w=1920&q=80"
        size="page"
      />

      <section className="section-padding">
        <div className="container-wide">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {inquiryPaths.map((path) => (
              <div key={path.title} className="card p-6">
                <h2 className="font-semibold text-stone-900">{path.title}</h2>
                <p className="mt-2 text-sm text-stone-600">{path.description}</p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-16 max-w-xl">
            <h2 className="font-display text-2xl font-semibold text-stone-900">
              Send a Message
            </h2>
            <p className="mt-2 text-stone-600">
              Fill out the form below and we&apos;ll get back to you as soon as possible.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
