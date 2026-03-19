"use client";

const genres = [
  { key: "ALL", label: "All" },
  { key: "ROMANCE", label: "Romance" },
  { key: "THRILLER", label: "Thriller" },
  { key: "COMEDY", label: "Comedy" },
  { key: "DRAMA", label: "Drama" },
];

interface GenreFilterProps {
  selected: string;
  onChange: (genre: string) => void;
}

export function GenreFilter({ selected, onChange }: GenreFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto px-4 py-3 hide-scrollbar">
      {genres.map((genre) => (
        <button
          key={genre.key}
          onClick={() => onChange(genre.key)}
          className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-body font-medium transition-all ${
            selected === genre.key
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-secondary-foreground hover:bg-muted"
          }`}
        >
          {genre.label}
        </button>
      ))}
    </div>
  );
}
