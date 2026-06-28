import Image from "next/image";
import Link from "next/link";
import { WorkStay } from "@/types";

interface WorkStayCardProps {
  workStay: WorkStay;
}

export default function WorkStayCard({ workStay }: WorkStayCardProps) {
  return (
    <article className="card group flex flex-col">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={workStay.image}
          alt={workStay.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-stone-700">
          {workStay.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium uppercase tracking-wider text-ocean-600">
          {workStay.location}
        </p>
        <h3 className="mt-1 font-display text-lg font-semibold text-stone-900">
          {workStay.name}
        </h3>
        <p className="mt-2 text-sm text-stone-600">{workStay.description}</p>
        <dl className="mt-4 grid grid-cols-2 gap-2 text-xs">
          <div>
            <dt className="font-medium text-stone-500">Work</dt>
            <dd className="text-stone-700">{workStay.workType}</dd>
          </div>
          <div>
            <dt className="font-medium text-stone-500">Length</dt>
            <dd className="text-stone-700">{workStay.stayLength}</dd>
          </div>
          <div>
            <dt className="font-medium text-stone-500">Accommodation</dt>
            <dd className="text-stone-700">{workStay.accommodation}</dd>
          </div>
          <div>
            <dt className="font-medium text-stone-500">Meals</dt>
            <dd className="text-stone-700">{workStay.meals}</dd>
          </div>
        </dl>
        <p className="mt-3 text-xs text-stone-500">
          Skill level: {workStay.skillLevel}
        </p>
        <Link
          href={`/work-stays#${workStay.slug}`}
          className="mt-4 inline-flex text-sm font-semibold text-ocean-600 transition hover:text-ocean-800"
        >
          View Opportunity &rarr;
        </Link>
      </div>
    </article>
  );
}
