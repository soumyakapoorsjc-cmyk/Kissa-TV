"use client";

import { useState, useMemo } from "react";
import { GenreFilter } from "@/components/GenreFilter";
import { StoryCard } from "@/components/StoryCard";
import { Sparkles, Film } from "lucide-react";

interface Story {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  type: string;
  genre: string;
  totalEpisodes: number;
  rating: number;
  views: number;
}

interface Props {
  stories: Story[];
  initialGenre: string;
  initialType: string;
}

export function ExploreClient({ stories, initialGenre, initialType }: Props) {
  const [selectedGenre, setSelectedGenre] = useState(initialGenre);
  const [selectedType, setSelectedType] = useState(initialType);

  const filteredStories = useMemo(() => {
    return stories.filter((s) => {
      if (selectedGenre !== "ALL" && s.genre !== selectedGenre) return false;
      if (selectedType !== "ALL" && s.type !== selectedType) return false;
      return true;
    });
  }, [stories, selectedGenre, selectedType]);

  return (
    <div className="min-h-screen bg-background pt-4">
      <header className="px-4 pb-2">
        <h1 className="text-2xl font-extrabold text-white">Explore</h1>
        <p className="text-sm text-gray-400">
          Discover stories across all genres
        </p>
      </header>

      {/* Type filter */}
      <div className="flex gap-2 px-4 py-2">
        {[
          { id: "ALL", label: "All", icon: null },
          { id: "INTERACTIVE", label: "Interactive", icon: Sparkles },
          { id: "STANDARD", label: "Series", icon: Film },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setSelectedType(id)}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all ${
              selectedType === id
                ? "bg-accent text-white shadow-lg shadow-accent/30"
                : "bg-card-bg text-gray-400 hover:text-white"
            }`}
          >
            {Icon && <Icon size={14} />}
            {label}
          </button>
        ))}
      </div>

      {/* Genre filter */}
      <GenreFilter selected={selectedGenre} onChange={setSelectedGenre} />

      {/* Story grid */}
      <div className="px-4 py-4">
        <p className="mb-3 text-sm text-gray-500">
          {filteredStories.length} stories found
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filteredStories.map((story) => (
            <div key={story.id} className="w-full">
              <StoryCard {...story} size="large" />
            </div>
          ))}
        </div>

        {filteredStories.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 text-5xl">🔍</div>
            <h3 className="text-lg font-bold text-white">No stories found</h3>
            <p className="text-sm text-gray-400">
              Try changing your filters to discover more stories
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
