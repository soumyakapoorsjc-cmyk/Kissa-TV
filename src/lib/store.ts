import { create } from "zustand";

interface AppState {
  userId: string;
  showPaywall: boolean;
  currentStoryId: string | null;

  setShowPaywall: (show: boolean, storyId?: string) => void;
  setUserId: (id: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  userId: "demo-user",
  showPaywall: false,
  currentStoryId: null,

  setShowPaywall: (show, storyId) =>
    set({ showPaywall: show, currentStoryId: storyId || null }),
  setUserId: (id) => set({ userId: id }),
}));
