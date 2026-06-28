import Link from "next/link";
import { Guide } from "@/types";

interface GuideCardProps {
  guide: Guide;
}

export default function GuideCard({ guide }: GuideCardProps) {
  return (
    <article className="card flex flex-col p-6">
      <span className="text-xs font-medium uppercase tracking-wider text-forest-600">
        {guide.category}
      </span>
      <h3 className="mt-2 font-display text-lg font-semibold text-stone-900">
        {guide.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">
        {guide.description}
      </p>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs text-stone-500">{guide.readTime} read</span>
        <Link
          href={`/guides#${guide.slug}`}
          className="text-sm font-semibold text-ocean-600 transition hover:text-ocean-800"
        >
          Read Guide &rarr;
        </Link>
      </div>
    </article>
  );
}
