import { io as ClientIO } from "socket.io-client";

// ─── Constants ───────────────────────────────────────────────────────────────

const SONG_TITLES = [
  "Calm Breeze",
  "Morning Ragha",
  "Midnight Breeze",
  "Crimson Echoes",
];
let songTitleIndex = 0;

const PROGRESS_STEPS = [
  { progress: 0, status: "generating" },
  { progress: 25, status: "started AI audio engine" },
  { progress: 50, status: "initializing audio engine" },
  { progress: 75, status: "processing your audio" },
  { progress: 90, status: "enhancing with AI audio" },
];

// Replace these with real generated images or your CDN URLs
const COMPLETION_IMAGES = "/group1.svg";

// ─── Types ────────────────────────────────────────────────────────────────────

interface GenerationPayload {
  id: string;
  prompt: string;
  version: "v1" | "v2";
  songTitle: string;
  progress: number;
  status: string;
  image?: string;
}

// ─── Core runner ─────────────────────────────────────────────────────────────

const runVersion = (
  socket: ReturnType<typeof ClientIO>,
  jobId: string,
  prompt: string,
  version: "v1" | "v2",
  songTitle: string,
  image: string,
  stepIntervalMs: number,
) => {
  let stepIndex = 0;

  const base: Omit<GenerationPayload, "progress" | "status"> = {
    id: jobId,
    prompt,
    version,
    songTitle,
  };

  // ── Step 0: GENERATION_STARTED ──
  socket.emit("GENERATION_STARTED", {
    ...base,
    progress: PROGRESS_STEPS[0].progress,
    status: PROGRESS_STEPS[0].status,
  } satisfies GenerationPayload);

  stepIndex = 1;

  // ── Steps 1–4: GENERATION_PROGRESS ──
  const interval = setInterval(() => {
    if (stepIndex < PROGRESS_STEPS.length) {
      const step = PROGRESS_STEPS[stepIndex];

      socket.emit("GENERATION_PROGRESS", {
        ...base,
        progress: step.progress,
        status: step.status,
      } satisfies GenerationPayload);

      stepIndex++;
    } else {
      // ── Final step: GENERATION_COMPLETE ──
      clearInterval(interval);

      socket.emit("GENERATION_COMPLETE", {
        ...base,
        progress: 100,
        status: prompt, // status becomes the prompt text on completion
        image, // artwork sent only on completion
      } satisfies GenerationPayload);
    }
  }, stepIntervalMs);
};

// ─── Public API ───────────────────────────────────────────────────────────────

export const simulateGeneration = (jobId: string, prompt: string) => {
  const socket = ClientIO("http://localhost:4000");

  // Shared metadata — both versions get identical song + image
  const songTitle = SONG_TITLES[songTitleIndex % SONG_TITLES.length];
  const image = COMPLETION_IMAGES[songTitleIndex % COMPLETION_IMAGES.length];
  songTitleIndex++;

  // ── V1 starts immediately (3 s / step → completes in ~15 s) ──
  runVersion(socket, jobId, prompt, "v1", songTitle, image, 3000);

  // ── V2 starts 15–20 s later, slightly slower so v1 finishes first ──
  // v2 step interval is 3.3 s so v2 finishes ~1.5 s after v1 once both are near the end
  const v2Delay = 3000 + Math.floor(Math.random() * 2000); // 15 000 – 20 000 ms

  setTimeout(() => {
    runVersion(socket, jobId, prompt, "v2", songTitle, image, 3000);
  }, v2Delay);
};
