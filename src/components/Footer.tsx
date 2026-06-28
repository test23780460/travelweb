import Link from "next/link";

const footerLinks = {
  explore: [
    { href: "/destinations", label: "Destinations" },
    { href: "/guides", label: "Travel Guides" },
    { href: "/work-stays", label: "Work Stays" },
    { href: "/resources", label: "Resources" },
    { href: "/stories", label: "Stories" },
  ],
  company: [
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Use" },
    { href: "/listing-terms", label: "Listing Terms" },
    { href: "/host-guidelines", label: "Host Guidelines" },
    { href: "/traveler-safety", label: "Traveler Safety" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-900 text-stone-300">
      <div className="container-wide section-padding">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ocean-500 text-sm font-bold text-white">
                S
              </span>
              <span className="font-display text-xl font-semibold text-white">
                Shilo Travel
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-stone-400">
              Discover meaningful places, travel with curiosity, and connect
              deeper through destination guides and work stay opportunities.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-200">
              Explore
            </h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone-400 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-200">
              Company
            </h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone-400 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-200">
              Legal & Safety
            </h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone-400 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 rounded-xl border border-stone-700 bg-stone-800/50 p-6">
          <p className="text-xs leading-relaxed text-stone-400">
            This website provides destination information, travel resources, and
            listing opportunities. It does not directly process travel bookings,
            ticket purchases, rentals, cruises, flights, or transportation
            reservations.
          </p>
        </div>

        <p className="mt-8 text-center text-xs text-stone-500">
          &copy; {new Date().getFullYear()} Shilo Travel. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
