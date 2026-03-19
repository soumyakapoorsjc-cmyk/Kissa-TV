"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  ArrowLeft,
  Volume2,
  VolumeX,
  Pause,
  Play,
  SkipForward,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { ChoiceScreen } from "./ChoiceScreen";

interface Clip {
  id: string;
  clipNumber: number;
  videoUrl: string;
  duration: number;
  choicePath: string | null;
}

interface Choice {
  id: string;
  optionA: string;
  optionB: string;
  descriptionA: string | null;
  descriptionB: string | null;
}

interface EpisodePlayerProps {
  storyId: string;
  storyTitle: string;
  storyType: string;
  episodeId: string;
  episodeNumber: number;
  episodeTitle: string;
  totalEpisodes: number;
  clips: Clip[];
  choice: Choice | null;
  previousChoice: string | null;
}

export function EpisodePlayer({
  storyId,
  storyTitle,
  storyType,
  episodeId,
  episodeNumber,
  episodeTitle,
  totalEpisodes,
  clips,
  choice,
  previousChoice,
}: EpisodePlayerProps) {
  const router = useRouter();
  const [currentClipIndex, setCurrentClipIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [showChoice, setShowChoice] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const controlsTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const relevantClips = clips.filter((clip) => {
    if (clip.choicePath === null) return true;
    if (previousChoice && clip.choicePath === previousChoice) return true;
    if (!previousChoice && clip.choicePath === "A") return true;
    return false;
  });

  const sortedClips = relevantClips.sort(
    (a, b) => a.clipNumber - b.clipNumber
  );
  const currentClip = sortedClips[currentClipIndex];
  const totalClips = sortedClips.length;

  const goToNextClip = useCallback(() => {
    if (currentClipIndex < totalClips - 1) {
      setCurrentClipIndex((prev) => prev + 1);
      setProgress(0);
    } else {
      if (choice && storyType === "INTERACTIVE") {
        setIsPlaying(false);
        setShowChoice(true);
      } else {
        fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: "demo-user",
            storyId,
            episodeNumber,
          }),
        }).then(() => {
          if (episodeNumber < totalEpisodes) {
            router.push(`/watch/${storyId}/${episodeNumber + 1}`);
          } else {
            router.push(`/story/${storyId}?completed=true`);
          }
        });
      }
    }
  }, [
    currentClipIndex,
    totalClips,
    choice,
    storyType,
    storyId,
    episodeNumber,
    totalEpisodes,
    router,
  ]);

  useEffect(() => {
    if (!isPlaying || showChoice) return;

    const clipDuration = currentClip?.duration || 6;
    const intervalMs = 50;
    const totalSteps = (clipDuration * 1000) / intervalMs;
    let step = 0;

    timerRef.current = setInterval(() => {
      step++;
      setProgress((step / totalSteps) * 100);
      if (step >= totalSteps) {
        if (timerRef.current) clearInterval(timerRef.current);
        goToNextClip();
      }
    }, intervalMs);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentClipIndex, isPlaying, showChoice, currentClip, goToNextClip]);

  const handleScreenTap = useCallback(() => {
    setShowControls(true);
    if (controlsTimerRef.current) clearTimeout(controlsTimerRef.current);
    controlsTimerRef.current = setTimeout(() => setShowControls(false), 3000);
  }, []);

  const handleChoice = async (selectedOption: "A" | "B") => {
    await fetch("/api/choices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: "demo-user",
        episodeId,
        choiceId: choice?.id,
        selectedOption,
      }),
    });

    await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: "demo-user",
        storyId,
        episodeNumber,
        choice: selectedOption,
      }),
    });

    if (episodeNumber < totalEpisodes) {
      router.push(
        `/watch/${storyId}/${episodeNumber + 1}?choice=${selectedOption}`
      );
    } else {
      router.push(`/story/${storyId}?completed=true`);
    }
  };

  if (showChoice && choice) {
    return (
      <ChoiceScreen
        optionA={choice.optionA}
        optionB={choice.optionB}
        descriptionA={choice.descriptionA}
        descriptionB={choice.descriptionB}
        episodeNumber={episodeNumber}
        onChoice={handleChoice}
      />
    );
  }

  return (
    <div
      className="fixed inset-0 bg-background z-50 flex flex-col"
      onClick={handleScreenTap}
    >
      {/* 9:16 video area */}
      <div className="flex-1 relative flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 via-background to-secondary/30" />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-8">
            <div className="mb-4 text-6xl opacity-20">🎬</div>
            <p className="font-display font-bold text-foreground text-lg">
              {episodeTitle}
            </p>
            <p className="text-muted-foreground font-body text-sm mt-1">
              Clip {currentClipIndex + 1} of {totalClips}
            </p>
          </div>
        </div>
      </div>

      {/* Clip progress bars */}
      <div className="absolute top-0 left-0 right-0 z-20 flex gap-0.5 px-2 pt-2">
        {sortedClips.map((_, idx) => (
          <div
            key={idx}
            className="flex-1 h-0.5 rounded-full bg-foreground/20 overflow-hidden"
          >
            <div
              className={`h-full rounded-full transition-all duration-100 ${
                idx < currentClipIndex
                  ? "w-full bg-foreground/80"
                  : idx === currentClipIndex
                    ? "bg-primary"
                    : "w-0"
              }`}
              style={
                idx === currentClipIndex ? { width: `${progress}%` } : undefined
              }
            />
          </div>
        ))}
      </div>

      {/* Top controls */}
      <div
        className={`absolute top-4 left-0 right-0 z-20 flex items-center justify-between px-4 pt-2 transition-opacity duration-300 ${
          showControls ? "opacity-100" : "opacity-0"
        }`}
      >
        <button
          onClick={(e) => {
            e.stopPropagation();
            router.push(`/story/${storyId}`);
          }}
          className="p-2 glass-effect rounded-full"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div className="text-center">
          <p className="text-muted-foreground text-xs font-body truncate max-w-[200px]">
            {storyTitle}
          </p>
          <p className="font-display font-bold text-foreground text-sm">
            Ep {episodeNumber} · {episodeTitle}
          </p>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsMuted(!isMuted);
          }}
          className="p-2 glass-effect rounded-full"
        >
          {isMuted ? (
            <VolumeX className="w-5 h-5 text-foreground" />
          ) : (
            <Volume2 className="w-5 h-5 text-foreground" />
          )}
        </button>
      </div>

      {/* Bottom controls */}
      <div
        className={`absolute bottom-0 left-0 right-0 z-20 p-4 pb-8 transition-opacity duration-300 ${
          showControls ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsPlaying(!isPlaying);
            }}
            className="w-16 h-16 rounded-full bg-background/50 flex items-center justify-center backdrop-blur-sm transition-all hover:bg-background/70"
          >
            {isPlaying ? (
              <Pause className="w-8 h-8 text-foreground fill-foreground" />
            ) : (
              <Play className="w-8 h-8 text-foreground fill-foreground ml-1" />
            )}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToNextClip();
            }}
            className="p-3 glass-effect rounded-full transition-all hover:bg-background/50"
          >
            <SkipForward className="w-5 h-5 text-foreground" />
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground font-body">
          <span>
            Ep {episodeNumber}/{totalEpisodes}
          </span>
          <span>
            Clip {currentClipIndex + 1}/{totalClips}
          </span>
        </div>
      </div>
    </div>
  );
}
