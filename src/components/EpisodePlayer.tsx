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

  const genreGradients: Record<string, string> = {
    ROMANCE:
      "linear-gradient(135deg, #1a0a10 0%, #2d1020 30%, #1a0a10 60%, #0a0a0a 100%)",
    THRILLER:
      "linear-gradient(135deg, #0a0a1a 0%, #1a1030 30%, #0a0a1a 60%, #0a0a0a 100%)",
    COMEDY:
      "linear-gradient(135deg, #1a1500 0%, #2d2510 30%, #1a1500 60%, #0a0a0a 100%)",
    DRAMA:
      "linear-gradient(135deg, #0a101a 0%, #102030 30%, #0a101a 60%, #0a0a0a 100%)",
  };

  return (
    <div
      className="fixed inset-0 z-40 flex flex-col bg-black"
      onClick={handleScreenTap}
    >
      {/* Visual representation of the "video" clip */}
      <div
        className="flex-1 relative flex items-center justify-center"
        style={{
          background: genreGradients.ROMANCE,
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-8">
            <div className="mb-4 text-6xl opacity-30">🎬</div>
            <p className="text-lg font-medium text-white/70">
              {episodeTitle}
            </p>
            <p className="text-sm text-white/40 mt-1">
              Clip {currentClipIndex + 1} of {totalClips}
            </p>
          </div>
        </div>
      </div>

      {/* Clip progress bars */}
      <div className="absolute top-0 left-0 right-0 z-10 flex gap-1 px-2 pt-2">
        {sortedClips.map((_, idx) => (
          <div
            key={idx}
            className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/20"
          >
            <div
              className={`h-full rounded-full transition-all ${
                idx < currentClipIndex
                  ? "w-full bg-white"
                  : idx === currentClipIndex
                    ? "bg-accent"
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
        className={`absolute top-4 left-0 right-0 z-10 flex items-center justify-between px-4 pt-2 transition-opacity duration-300 ${
          showControls ? "opacity-100" : "opacity-0"
        }`}
      >
        <button
          onClick={(e) => {
            e.stopPropagation();
            router.push(`/story/${storyId}`);
          }}
          className="rounded-full bg-black/50 p-2 backdrop-blur-sm"
        >
          <ArrowLeft size={20} className="text-white" />
        </button>
        <div className="text-center">
          <p className="text-xs text-gray-400 truncate max-w-[200px]">
            {storyTitle}
          </p>
          <p className="text-sm font-bold text-white">
            Ep {episodeNumber} · {episodeTitle}
          </p>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsMuted(!isMuted);
          }}
          className="rounded-full bg-black/50 p-2 backdrop-blur-sm"
        >
          {isMuted ? (
            <VolumeX size={20} className="text-white" />
          ) : (
            <Volume2 size={20} className="text-white" />
          )}
        </button>
      </div>

      {/* Bottom controls */}
      <div
        className={`absolute bottom-0 left-0 right-0 z-10 p-4 transition-opacity duration-300 ${
          showControls ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsPlaying(!isPlaying);
            }}
            className="rounded-full bg-white/20 p-3 backdrop-blur-sm transition-all hover:bg-white/30"
          >
            {isPlaying ? (
              <Pause size={24} className="text-white" fill="white" />
            ) : (
              <Play size={24} className="text-white ml-0.5" fill="white" />
            )}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToNextClip();
            }}
            className="rounded-full bg-white/20 p-3 backdrop-blur-sm transition-all hover:bg-white/30"
          >
            <SkipForward size={24} className="text-white" />
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-gray-400">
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
