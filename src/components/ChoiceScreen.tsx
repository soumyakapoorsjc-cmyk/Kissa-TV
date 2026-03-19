"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";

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
  const [selected, setSelected] = useState<"A" | "B" | null>(null);
  const [countdown, setCountdown] = useState(15);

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
    <div className="fixed inset-0 bg-background z-50 flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="text-accent text-xs font-display font-bold uppercase tracking-wider">
              Your Choice
            </span>
            <Sparkles className="w-5 h-5 text-primary" />
          </div>

          <h2 className="font-display font-extrabold text-foreground text-2xl">
            What happens next?
          </h2>
          <p className="text-muted-foreground font-body text-sm mt-1">
            Episode {episodeNumber} complete — choose to continue
          </p>
        </div>

        {/* Timer */}
        <div className="w-full max-w-sm mb-6">
          <div className="flex items-center justify-between mb-1">
            <span className="text-muted-foreground text-xs font-body">
              Auto-select in
            </span>
            <span
              className={`font-display font-bold text-sm ${countdown <= 5 ? "text-destructive" : "text-foreground"}`}
            >
              {countdown}s
            </span>
          </div>
          <div className="w-full h-1 bg-foreground/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full animate-timer-shrink"
              style={
                { "--timer-duration": "15s" } as React.CSSProperties
              }
            />
          </div>
        </div>

        {/* Choice cards */}
        <div className="w-full max-w-sm space-y-3">
          <button
            onClick={() => handleSelect("A")}
            disabled={!!selected}
            className={`w-full glass-choice rounded-xl px-5 py-4 text-left transition-all hover:scale-[1.02] active:scale-[0.98] ${
              selected === "A"
                ? "!bg-primary/20 !border-primary scale-[1.02]"
                : selected === "B"
                  ? "opacity-40"
                  : ""
            }`}
          >
            <div className="flex items-start gap-4">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  selected === "A" ? "bg-primary" : "bg-secondary"
                }`}
              >
                <span
                  className={`font-display font-extrabold text-lg ${selected === "A" ? "text-primary-foreground" : "text-foreground"}`}
                >
                  A
                </span>
              </div>
              <div>
                <h3 className="font-display font-bold text-foreground text-base">
                  {optionA}
                </h3>
                {descriptionA && (
                  <p className="text-muted-foreground font-body text-xs mt-1 line-clamp-2">
                    {descriptionA}
                  </p>
                )}
              </div>
            </div>
          </button>

          <div className="flex items-center gap-3 px-4">
            <div className="h-px flex-1 bg-border" />
            <span className="text-muted-foreground text-[10px] font-display font-bold">
              OR
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <button
            onClick={() => handleSelect("B")}
            disabled={!!selected}
            className={`w-full glass-choice rounded-xl px-5 py-4 text-left transition-all hover:scale-[1.02] active:scale-[0.98] ${
              selected === "B"
                ? "!bg-primary/20 !border-primary scale-[1.02]"
                : selected === "A"
                  ? "opacity-40"
                  : ""
            }`}
          >
            <div className="flex items-start gap-4">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  selected === "B" ? "bg-primary" : "bg-secondary"
                }`}
              >
                <span
                  className={`font-display font-extrabold text-lg ${selected === "B" ? "text-primary-foreground" : "text-foreground"}`}
                >
                  B
                </span>
              </div>
              <div>
                <h3 className="font-display font-bold text-foreground text-base">
                  {optionB}
                </h3>
                {descriptionB && (
                  <p className="text-muted-foreground font-body text-xs mt-1 line-clamp-2">
                    {descriptionB}
                  </p>
                )}
              </div>
            </div>
          </button>
        </div>

        {selected && (
          <div className="mt-6 text-center">
            <div className="inline-flex items-center gap-2 bg-primary/20 px-4 py-2 rounded-full">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="font-display font-bold text-primary text-sm">
                Loading your path...
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
