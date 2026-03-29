import { create } from "zustand";

export type GenerationStatus =
  | "pending"
  | "generating"
  | "started AI audio engine"
  | "initializing audio engine"
  | "processing your audio"
  | "enhancing with AI audio"
  | "completed"
  | "failed";

export type Generation = {
  id: string; // `${jobId}-${version}`
  prompt: string;
  version: "v1" | "v2";
  songTitle: string;
  status: GenerationStatus | string; // string to allow prompt text on completion
  progress: number; // 0 | 25 | 50 | 75 | 90 | 100
  image?: string; // only present after GENERATION_COMPLETE
};

type Store = {
  generations: Generation[];
  addGeneration: (g: Generation) => void;
  updateGeneration: (id: string, data: Partial<Generation>) => void;
  clearGenerations: () => void;
  isProfileOpen: boolean;
  setProfileOpen: (open: boolean) => void;
};

export const useGenerationStore = create<Store>((set) => ({
  generations: [],
  isProfileOpen: false,

  addGeneration: (g) =>
    set((state) => ({
      // Prevent duplicate entries if GENERATION_STARTED fires twice
      generations: state.generations.some((x) => x.id === g.id)
        ? state.generations
        : [...state.generations, g],
    })),

  updateGeneration: (id, data) =>
    set((state) => ({
      generations: state.generations.map((g) =>
        g.id !== id ? g : { ...g, ...data },
      ),
    })),

  clearGenerations: () => set({ generations: [] }),

  setProfileOpen: (open) => set({ isProfileOpen: open }),
}));
