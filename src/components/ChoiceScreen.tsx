"use client";

import { useState } from "react";
import { Sparkles, Clock } from "lucide-react";

interface ChoiceScreenProps {
  optionA: string;
  optionB: string;
  descriptionA: string | null;
  descriptionB: string | null;
  episodeNumber: number;
  onChoice: (choice: "A" | "B") => void;
}

export function ChoiceScreen({
  optionA,
  optionB,
  descriptionA,
  descriptionB,
  episodeNumber,
  onChoice,
}: ChoiceScreenProps) {
  const [hoveredChoice, setHoveredChoice] = useState<"A" | "B" | null>(null);
  const [countdown, setCountdown] = useState(15);
  const [selected, setSelected] = useState<"A" | "B" | null>(null);

  useState(() => {
    const timer = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          clearInterval(timer);
          if (!selected) {
            setSelected("A");
            onChoice("A");
          }
          return 0;
        }
        return c - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  });

  const handleSelect = (choice: "A" | "B") => {
    if (selected) return;
    setSelected(choice);
    setTimeout(() => onChoice(choice), 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95">
      <div className="w-full max-w-lg px-6">
        <div className="mb-2 flex items-center justify-center gap-2">
          <Sparkles className="text-accent" size={20} />
          <span className="text-sm font-bold text-accent uppercase tracking-wider">
            Your Choice
          </span>
          <Sparkles className="text-accent" size={20} />
        </div>

        <h2 className="mb-2 text-center text-2xl font-extrabold text-white">
          What happens next?
        </h2>
        <p className="mb-8 text-center text-sm text-gray-400">
          Episode {episodeNumber} complete — choose to continue
        </p>

        <div className="mb-6 flex items-center justify-center gap-2">
          <Clock size={14} className="text-amber-400" />
          <span
            className={`text-sm font-mono font-bold ${countdown <= 5 ? "text-red-400" : "text-amber-400"}`}
          >
            {countdown}s
          </span>
          <div className="h-1.5 w-32 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-accent transition-all duration-1000"
              style={{ width: `${(countdown / 15) * 100}%` }}
            />
          </div>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => handleSelect("A")}
            onMouseEnter={() => setHoveredChoice("A")}
            onMouseLeave={() => setHoveredChoice(null)}
            disabled={!!selected}
            className={`choice-card w-full rounded-2xl border-2 p-5 text-left transition-all ${
              selected === "A"
                ? "border-accent bg-accent/20 scale-[1.02]"
                : selected === "B"
                  ? "border-border/30 bg-card-bg/50 opacity-40"
                  : hoveredChoice === "A"
                    ? "border-accent/60 bg-accent/10"
                    : "border-border bg-card-bg hover:border-accent/40"
            }`}
          >
            <div className="flex items-start gap-4">
              <div
                className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl text-lg font-extrabold ${
                  selected === "A" || hoveredChoice === "A"
                    ? "bg-accent text-white"
                    : "bg-white/10 text-white"
                }`}
              >
                A
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{optionA}</h3>
                {descriptionA && (
                  <p className="mt-1 text-sm text-gray-400">{descriptionA}</p>
                )}
              </div>
            </div>
          </button>

          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs font-bold text-muted">OR</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <button
            onClick={() => handleSelect("B")}
            onMouseEnter={() => setHoveredChoice("B")}
            onMouseLeave={() => setHoveredChoice(null)}
            disabled={!!selected}
            className={`choice-card w-full rounded-2xl border-2 p-5 text-left transition-all ${
              selected === "B"
                ? "border-accent bg-accent/20 scale-[1.02]"
                : selected === "A"
                  ? "border-border/30 bg-card-bg/50 opacity-40"
                  : hoveredChoice === "B"
                    ? "border-accent/60 bg-accent/10"
                    : "border-border bg-card-bg hover:border-accent/40"
            }`}
          >
            <div className="flex items-start gap-4">
              <div
                className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl text-lg font-extrabold ${
                  selected === "B" || hoveredChoice === "B"
                    ? "bg-accent text-white"
                    : "bg-white/10 text-white"
                }`}
              >
                B
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{optionB}</h3>
                {descriptionB && (
                  <p className="mt-1 text-sm text-gray-400">{descriptionB}</p>
                )}
              </div>
            </div>
          </button>
        </div>

        {selected && (
          <div className="mt-6 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-4 py-2 text-sm font-semibold text-accent">
              <Sparkles size={14} />
              Loading your path...
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
