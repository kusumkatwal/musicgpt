"use client";
import { useGenerationStore } from "@/store/useGenerationStore";
import type { Generation } from "@/store/useGenerationStore";
import { GenerationItem } from "./GenerationItem";
import { useState } from "react";
import { MusicPlayerPopup } from "../music-player-popup";
import { motion } from "framer-motion";

export function UserProfile() {
  const generations = useGenerationStore((state) => state.generations);
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<Generation | null>(null);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -10 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="mt-5 fixed profile_box z-50 flex flex-col w-[400px] h-[639px] rounded-[20px] gap-[20px] bg-[#16191C] border border-[#1D2125] shadow-[0px_0px_24px_0px_#0000007A]"
      style={{ top: 56, right: 16 }}
    >
      <div className="w-[400px] h-[639px] flex flex-col gap-5 p-[20px_16px]">
        {/* Profile Header */}
        <div className="w-[368px] h-[60px] flex gap-3 items-center">
          {/* Avatar container: fixed size, relative for absolute children */}
          <div className="relative w-[60px] h-[60px]">
            <svg
              width="60"
              height="60"
              viewBox="0 0 60 60"
              className="absolute inset-0"
            >
              {/* ... gradient definitions ... */}
              <circle
                cx="30"
                cy="30"
                r="29"
                fill="none"
                stroke="url(#ringGrad)"
                strokeWidth="2"
              />
            </svg>
            <div
              className="absolute rounded-full bg-[#16191C] shadow-[0px_4px_32.6px_-13px_#AA00FF] flex items-center justify-center"
              style={{ top: 2, left: 2, width: 56, height: 56 }}
            >
              <span
                className="text-[#c8ccd0] select-none leading-none"
                style={{
                  fontFamily: "'Georgia', serif",
                  fontSize: 16,
                  letterSpacing: "-0.03em",
                }}
              >
                J
              </span>
            </div>
          </div>

          {/* Text container */}
          <div className="flex flex-col gap-1 w-[260px]">
            <span className="font-medium text-[16px] text-[#E4E6E8] leading-none align-bottom">
              Johnny
            </span>
            <span className="font-normal text-[14px] text-[#898C92] leading-none align-bottom">
              @johnny
            </span>
          </div>

          <div>
            <img src="/Settings.svg" alt="Settings" />
          </div>
        </div>

        {/* Credits Section */}
        <div className="h-[50px] w-[368px] rounded-[12px] flex items-center justify-between p-4 bg-[#212529]">
          <div className="flex items-center gap-1">
            <span className="text-[#E4E6E8] font-['Inter'] font-semibold text-sm leading-none align-bottom">
              120/500 credits
            </span>
            <img
              src="/info-circle.svg"
              alt="Info"
              className="h-[18px] w-[18px]"
            />
          </div>

          <div className="flex gap-[2px] ">
            <span className="text-[#777A80] font-medium text-[14px] leading-none">
              Top Up
            </span>
            <img src="/Frame.svg" alt="Top up" className="h-4 w-4" />
          </div>
        </div>

        {/** Separator */}
        <div className="h-0 w-[368px] border border-[#303438]"> </div>
        {/* Generations List */}
        <div className="flex flex-col gap-1">
          <div className="flex flex-col gap-1 pb-[34px]">
            {/* Insufficient Credits Warning */}
            <div className="relative p-4 flex justify-between items-center rounded-[12px] bg-[#D89C3A14]">
              <button className="h-6 w-6 border bg-[#16191C] border-[#303438] rounded-full absolute top-[-9px] left-[351px] flex items-center justify-center">
                <img src="/cross.svg" alt="Close" />
              </button>
              <div className="flex flex-col gap-1 ">
                <span className="flex items-center">
                  <img src="/warn.svg" alt="Warning" className="h-5 w-5" />
                  <span className="text-[#D89C3A] font-['Inter'] text-sm font-normal">
                    Insufficient credits
                  </span>
                </span>
                <span className="font-['Inter'] text-sm font-normal text-[#BFC2C8]">
                  Your credit balance : 0
                </span>
              </div>

              <div className="p-[3px_12px] rounded-[10px] border border-[#5D6165] gap-[10px] flex">
                <span className="text-white font-['Inter'] font-medium text-sm leading-[26px]">
                  Top Up
                </span>
              </div>
            </div>

            {/* Generation Items */}
            {generations.length > 0 ? (
              generations.map((item) => (
                <GenerationItem
                  key={item.id}
                  item={item}
                  hoveredItemId={hoveredItemId}
                  setHoveredItemId={setHoveredItemId}
                  onClick={() => {
                    if (item.progress === 100) {
                      setSelectedTrack(item);
                      setIsPlayerOpen(true);
                    }
                  }}
                />
              ))
            ) : (
              <div className="text-center text-gray-400 mt-10">
                Start creating music 🎵
              </div>
            )}

            <MusicPlayerPopup
              isOpen={isPlayerOpen}
              onClose={() => setIsPlayerOpen(false)}
              trackTitle={selectedTrack?.songTitle || ""}
              artist={selectedTrack?.prompt || ""}
              trackImage="/group1.png"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
