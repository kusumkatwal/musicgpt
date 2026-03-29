export type GenerationStatus =
  | "pending"
  | "generating"
  | "completed"
  | "failed";

export type Generation = {
  id: string;
  prompt: string;
  status: GenerationStatus;
  progress: number;

  result?: {
    version: string,
    title: string;
    duration: string;
  }[];

  error?: string;
};