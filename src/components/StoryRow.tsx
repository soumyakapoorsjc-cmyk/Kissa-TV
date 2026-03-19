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
    <section className="mb-6">
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <h2 className="font-display font-bold text-foreground text-lg">
          {title}
        </h2>
        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="flex items-center gap-1 text-accent text-sm font-body"
          >
            See All <ChevronRight className="w-4 h-4" />
          </Link>
        )}
      </div>
      <div className="flex gap-3 overflow-x-auto px-4 pb-2 hide-scrollbar">
        {stories.map((story) => (
          <StoryCard key={story.id} {...story} size={size} />
        ))}
      </div>
    </section>
  );
}
