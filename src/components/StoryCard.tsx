"use client";

import Link from "next/link";
import { Play, Sparkles } from "lucide-react";

interface StoryCardProps {
  id: string;
  title: string;
  coverImage: string;
  type: string;
  genre: string;
  rating: number;
  totalEpisodes: number;
  views: number;
  size?: "small" | "medium" | "large";
}

function formatViews(views: number): string {
  if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
  if (views >= 1000) return `${(views / 1000).toFixed(0)}K`;
  return views.toString();
}

const sizeMap = {
  small: "story-card-sm",
  medium: "story-card-md",
  large: "story-card-lg",
};

export function StoryCard({
  id,
  title,
  coverImage,
  type,
  genre,
  rating,
  totalEpisodes,
  views,
  size = "medium",
}: StoryCardProps) {
  return (
    <Link
      href={`/story/${id}`}
      className={`${sizeMap[size]} relative flex-shrink-0 rounded-lg overflow-hidden cursor-pointer group`}
    >
      <img
        src={coverImage}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

      <div className="absolute top-2 left-2 flex gap-1">
        {type === "INTERACTIVE" && (
          <span className="bg-primary text-primary-foreground text-[10px] font-display font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            INTERACTIVE
          </span>
        )}
      </div>

      <div className="absolute top-2 right-2">
        <span className="bg-secondary text-secondary-foreground font-display text-xs capitalize rounded-full px-2 py-0.5">
          {genre.toLowerCase()}
        </span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-2">
        <h3 className="font-display font-bold text-foreground text-sm leading-tight truncate">
          {title}
        </h3>
        <div className="flex items-center gap-1 mt-0.5">
          <span className="text-muted-foreground text-[10px] font-body">
            ⭐ {rating.toFixed(1)}
          </span>
          <span className="text-muted-foreground text-[10px]">·</span>
          <span className="text-muted-foreground text-[10px] font-body">
            {totalEpisodes} Eps
          </span>
          <span className="text-muted-foreground text-[10px]">·</span>
          <span className="text-muted-foreground text-[10px] font-body">
            {formatViews(views)}
          </span>
        </div>
      </div>

      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="w-10 h-10 rounded-full bg-primary/90 flex items-center justify-center">
          <Play className="w-5 h-5 text-primary-foreground fill-primary-foreground ml-0.5" />
        </div>
      </div>
    </Link>
  );
}
