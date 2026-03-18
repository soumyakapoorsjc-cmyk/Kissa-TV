"use client";

import { ChevronRight } from "lucide-react";
import { StoryCard } from "./StoryCard";
import Link from "next/link";

interface Story {
  id: string;
  title: string;
  coverImage: string;
  type: string;
  genre: string;
  rating: number;
  totalEpisodes: number;
  views: number;
}

interface StoryRowProps {
  title: string;
  stories: Story[];
  viewAllHref?: string;
  size?: "small" | "medium" | "large";
}

export function StoryRow({
  title,
  stories,
  viewAllHref,
  size = "medium",
}: StoryRowProps) {
  if (stories.length === 0) return null;

  return (
    <section className="mb-8">
      <div className="mb-3 flex items-center justify-between px-4">
        <h2 className="text-lg font-bold text-white">{title}</h2>
        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="flex items-center gap-0.5 text-sm text-accent hover:text-accent-light transition-colors"
          >
            See All <ChevronRight size={16} />
          </Link>
        )}
      </div>
      <div className="hide-scrollbar flex gap-3 overflow-x-auto px-4">
        {stories.map((story) => (
          <StoryCard key={story.id} {...story} size={size} />
        ))}
      </div>
    </section>
  );
}
