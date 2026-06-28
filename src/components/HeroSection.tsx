import Image from "next/image";
import Link from "next/link";

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  image?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  overlay?: boolean;
  size?: "full" | "page";
}

export default function HeroSection({
  title,
  subtitle,
  image = "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=80",
  primaryCta,
  secondaryCta,
  overlay = true,
  size = "full",
}: HeroSectionProps) {
  const heightClass =
    size === "full"
      ? "min-h-[85vh] sm:min-h-[90vh]"
      : "min-h-[40vh] sm:min-h-[45vh]";

  return (
    <section className={`relative flex items-center ${heightClass}`}>
      <Image
        src={image}
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-b from-stone-900/60 via-stone-900/40 to-stone-900/70" />
      )}
      <div className="container-wide relative z-10 px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-6 text-lg leading-relaxed text-stone-100 sm:text-xl">
              {subtitle}
            </p>
          )}
          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-wrap gap-4">
              {primaryCta && (
                <Link href={primaryCta.href} className="btn-primary">
                  {primaryCta.label}
                </Link>
              )}
              {secondaryCta && (
                <Link href={secondaryCta.href} className="btn-secondary bg-white/95">
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
