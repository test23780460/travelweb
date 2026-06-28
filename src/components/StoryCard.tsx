import Image from "next/image";
import Link from "next/link";
import { Story } from "@/types";

interface StoryCardProps {
  story: Story;
}

export default function StoryCard({ story }: StoryCardProps) {
  return (
    <article className="card group flex flex-col">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={story.image}
          alt={story.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="text-xs font-medium uppercase tracking-wider text-sunset-600">
          {story.category}
        </span>
        <h3 className="mt-2 font-display text-lg font-semibold text-stone-900">
          {story.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">
          {story.excerpt}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-stone-500">{story.readTime} read</span>
          <Link
            href={`/stories#${story.slug}`}
            className="text-sm font-semibold text-ocean-600 transition hover:text-ocean-800"
          >
            Read Story &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
