"use client";

import { Heart, Zap, Laugh, Drama } from "lucide-react";

const genres = [
  { id: "ALL", label: "All", icon: null, color: "bg-white/10 text-white" },
  {
    id: "ROMANCE",
    label: "Romance",
    icon: Heart,
    color: "bg-pink-600/20 text-pink-400",
    activeColor: "bg-pink-600 text-white",
  },
  {
    id: "THRILLER",
    label: "Thriller",
    icon: Zap,
    color: "bg-violet-600/20 text-violet-400",
    activeColor: "bg-violet-600 text-white",
  },
  {
    id: "COMEDY",
    label: "Comedy",
    icon: Laugh,
    color: "bg-amber-500/20 text-amber-400",
    activeColor: "bg-amber-500 text-white",
  },
  {
    id: "DRAMA",
    label: "Drama",
    icon: Drama,
    color: "bg-blue-600/20 text-blue-400",
    activeColor: "bg-blue-600 text-white",
  },
];

interface GenreFilterProps {
  selected: string;
  onChange: (genre: string) => void;
}

export function GenreFilter({ selected, onChange }: GenreFilterProps) {
  return (
    <div className="hide-scrollbar flex gap-2 overflow-x-auto px-4 py-3">
      {genres.map((genre) => {
        const isActive = selected === genre.id;
        const Icon = genre.icon;
        return (
          <button
            key={genre.id}
            onClick={() => onChange(genre.id)}
            className={`flex flex-shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all ${
              isActive
                ? genre.activeColor || "bg-accent text-white"
                : genre.color
            } ${isActive ? "shadow-lg" : "hover:brightness-125"}`}
          >
            {Icon && <Icon size={14} />}
            {genre.label}
          </button>
        );
      })}
    </div>
  );
}
