import { socket } from "./socket_client";
import { useGenerationStore } from "@/store/useGenerationStore";

export const initSocketListeners = () => {
  console.log("Socket listeners initialized.");

  socket.on("GENERATION_STARTED", (data) => {
    useGenerationStore.getState().addGeneration({
      id: `${data.id}-${data.version}`, // unique key per version
      prompt: data.prompt,
      version: data.version,
      songTitle: data.songTitle,
      status: data.status, // "generating"
      progress: data.progress, // 0
    });
  });

  socket.on("GENERATION_PROGRESS", (data) => {
    useGenerationStore
      .getState()
      .updateGeneration(`${data.id}-${data.version}`, {
        status: data.status, // "started AI audio engine" | "initializing..." etc.
        progress: data.progress, // 25 | 50 | 75 | 90
      });
  });

  socket.on("GENERATION_COMPLETE", (data) => {
    useGenerationStore
      .getState()
      .updateGeneration(`${data.id}-${data.version}`, {
        status: data.status, // the prompt text
        progress: 100,
        songTitle: data.songTitle,
        image: data.image,
      });
  });
};
