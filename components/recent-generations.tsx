"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { useGenerationStore } from "@/store/useGenerationStore";
import type { Generation } from "@/store/useGenerationStore";
import { MusicPlayerPopup } from "./music-player-popup";
import { GenerationItem } from "./RecentGenerationItem";

export function RecentGenerations() {
  const generations = useGenerationStore((state) => state.generations);
  const [selectedTrack, setSelectedTrack] = useState<Generation | null>(null);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  const handleOpen = (item: Generation) => {
    setSelectedTrack(item);
    setIsPlayerOpen(true);
  };

  return (
    <motion.section className="w-full max-w-[95vw] sm:max-w-[90vw] md:max-w-[800px] flex flex-col gap-3 sm:gap-4 px-2">
      {/* Title */}
      <h2 className="text-[#E4E6E8] text-sm sm:text-base md:text-lg font-semibold">
        Recent generations
      </h2>

      {/* List */}
      <div
        ref={listRef}
        className="flex flex-col gap-1 max-h-72 sm:max-h-80 md:max-h-96 overflow-y-auto"
      >
        {generations.length > 0 ? (
          generations.map((item) => (
            <GenerationItem
              key={item.id}
              item={item}
              onClick={() => handleOpen(item)}
            />
          ))
        ) : (
          <div className="text-center text-gray-400 mt-10">
            Start creating music 🎵
          </div>
        )}
      </div>

      {/* Player */}
      <MusicPlayerPopup
        isOpen={isPlayerOpen}
        onClose={() => setIsPlayerOpen(false)}
        trackTitle={selectedTrack?.songTitle || ""}
        artist={selectedTrack?.prompt || ""}
        trackImage="/group1.png"
      />
    </motion.section>
  );
}
