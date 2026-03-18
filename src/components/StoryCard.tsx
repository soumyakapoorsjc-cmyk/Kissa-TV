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

const genreColors: Record<string, string> = {
  ROMANCE: "from-pink-600/80 to-rose-500/80",
  THRILLER: "from-violet-600/80 to-purple-500/80",
  COMEDY: "from-amber-500/80 to-yellow-400/80",
  DRAMA: "from-blue-600/80 to-cyan-500/80",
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
  const sizeClasses = {
    small: "w-32 h-48",
    medium: "w-40 h-56",
    large: "w-48 h-64",
  };

  return (
    <Link href={`/story/${id}`} className="group flex-shrink-0">
      <div
        className={`${sizeClasses[size]} relative overflow-hidden rounded-xl bg-card-bg transition-all duration-300 group-hover:scale-105 group-hover:shadow-xl group-hover:shadow-accent/10`}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${coverImage})`,
            backgroundColor: "#2a2a2a",
          }}
        />

        <div className="gradient-overlay absolute inset-0" />

        <div className="absolute top-2 left-2 flex gap-1.5">
          {type === "INTERACTIVE" && (
            <span className="pulse-glow flex items-center gap-1 rounded-full bg-accent/90 px-2 py-0.5 text-[10px] font-bold text-white">
              <Sparkles size={10} />
              INTERACTIVE
            </span>
          )}
        </div>

        <div className="absolute right-2 top-2">
          <span
            className={`rounded-full bg-gradient-to-r ${genreColors[genre] || "from-gray-600/80 to-gray-500/80"} px-2 py-0.5 text-[10px] font-semibold text-white`}
          >
            {genre}
          </span>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-3">
          <h3 className="text-sm font-bold text-white line-clamp-2 leading-tight">
            {title}
          </h3>
          <div className="mt-1 flex items-center gap-2 text-[10px] text-gray-300">
            <span className="flex items-center gap-0.5">
              ⭐ {rating.toFixed(1)}
            </span>
            <span>•</span>
            <span>{totalEpisodes} Eps</span>
            <span>•</span>
            <span>{formatViews(views)} views</span>
          </div>
        </div>

        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/90 shadow-lg">
            <Play size={20} fill="white" className="text-white ml-0.5" />
          </div>
        </div>
      </div>
    </Link>
  );
}
