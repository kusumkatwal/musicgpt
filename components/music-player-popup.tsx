"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface MusicPlayerPopupProps {
  isOpen: boolean;
  onClose: () => void;
  trackImage?: string;
  trackTitle: string;
  artist: string;
}

export function MusicPlayerPopup({
  isOpen,
  onClose,
  trackImage = "/group1.png",
  trackTitle,
  artist,
}: MusicPlayerPopupProps) {
  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Reset everything and play from start when modal opens
  useEffect(() => {
    if (!isOpen) return;

    // Reset all UI states
    setIsShuffle(false);
    setIsRepeat(false);
    setIsLiked(false);
    setIsPlaying(false); // will be set to true after play() succeeds

    // Reset audio position and play
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.error("Auto-play failed:", err);
          // Browsers may block auto-play; user will need to click play button
        });
    }
  }, [isOpen]); // runs every time isOpen changes

  // Pause and reset audio when modal closes
  useEffect(() => {
    if (!isOpen && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [isOpen]);

  // Sync playing state with audio events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded); // ✅ fixed cleanup
    };
  }, [isOpen]); // re-run when isOpen changes to attach to new audio element

  if (!isOpen) return null;

  const togglePlay = async () => {
    if (!audioRef.current) return;

    try {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        await audioRef.current.play();
      }
    } catch (err) {
      console.error("Audio play error:", err);
    }
  };

  return (
    <div className="fixed inset-0 md:ml-[220px] flex items-end justify-center z-[9999]">
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="group w-full max-w-[1000px] rounded-[24px] pl-[5px] py-[5px] pr-5 border border-white/25 shadow-2xl mb-4"
        style={{
          background: "rgba(29, 33, 37, 0.45)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
          borderColor: "rgba(255,255,255,0.22)",
          borderStyle: "solid",
          borderWidth: "1px",
          backgroundImage:
            "linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
        }}
      >
        <audio ref={audioRef} src={"/BuildMyLife(InstrumentalWorship).mp3"} />

        {/* Close Button - appears on hover */}
        <button
          onClick={onClose}
          className="absolute -top-4 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#898C92] hover:text-white z-10 p-2 rounded-full bg-[#303438]"
          aria-label="Close"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Main Content */}
        <div className="flex items-center justify-between">
          {/* Album Art */}
          <div className="flex items-center gap-2">
            <div className="w-[85px] h-[85px] rounded-[20px] overflow-hidden shadow-2xl">
              <img
                src={trackImage}
                alt={trackTitle}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Track Info */}
            <div className="">
              <h2 className="text-[18px] font-semibold text-white">
                {trackTitle}
              </h2>
              <p className="text-[16px] text-[#898C92]">Kafka</p>
            </div>

            {/* Control Buttons */}
          </div>
          {/* Track Info & Controls */}

          <div className="flex items-center gap-4">
            <svg
              className="w-8 h-8 text-[#898C92] hover:text-white transition-colors duration-300"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M6 6h2v12H6V6zm3.5 6l8.5 6V6z" />
            </svg>

            {/* Play/Pause - Large */}
            <motion.button
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              onClick={togglePlay}
              className="p-3 rounded-full border border-[#303438] text-white shadow-lg hover:shadow-xl transition-shadow"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </motion.button>

            {/* Next */}

            <svg
              className="w-8 h-8 text-[#898C92] hover:text-white transition-colors duration-300"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M16 18h2V6h-2v12zM6 18l8.5-6L6 6z" />
            </svg>

            {/* Repeat */}

            <svg
              className="w-8 h-8 text-[#898C92] hover:text-white transition-colors duration-300"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z" />
            </svg>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            {/* Heart/Like */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsLiked(!isLiked)}
              className={`p-3 rounded-full transition-colors ${
                isLiked
                  ? "bg-red-500/20 text-red-500"
                  : "bg-[#303438] text-[#898C92] hover:text-white"
              }`}
              aria-label="Like"
            >
              <svg
                className="w-5 h-5"
                fill={isLiked ? "currentColor" : "none"}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </motion.button>

            {/* Share */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="ml-auto px-6 py-2 rounded-full bg-white text-black font-semibold hover:bg-gray-100 transition-colors"
            >
              Share
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Backdrop Click to Close */}
      <div
        className="fixed inset-0 -z-10"
        onClick={onClose}
        aria-hidden="true"
      />
    </div>
  );
}
