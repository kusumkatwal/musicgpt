"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useGenerationStore } from "@/store/useGenerationStore";

/* ----------------------------- Constants ----------------------------- */

const PLACEHOLDERS = [
  "Describe your music...",
  "Think synthwave with piano arpeggios...",
  "Create a cinematic piano ballad...",
  "Make it upbeat with guitar and bass...",
];

const CONTROL_MENUS = [
  { id: 1, icon: "/attach-file.svg", label: "Attach File" },
  { id: 2, icon: "/controls.svg", label: "Controls" },
  { id: 3, icon: "/wave.svg", label: "Create a song without vocals" },
];

/* ----------------------------- Component ----------------------------- */

export function PromptInput() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  const setProfileOpen = useGenerationStore((s) => s.setProfileOpen);

  const isDisabled = !prompt.trim() || loading;

  /* ----------------------------- Effects ----------------------------- */

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDERS.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  /* ----------------------------- Handlers ----------------------------- */

  const handleSubmit = async () => {
    if (isDisabled) return;

    try {
      setLoading(true);

      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      if (!res.ok) {
        console.error(await res.text());
        return;
      }

      setPrompt("");
      setProfileOpen(true);
    } catch (err) {
      console.error("API failed:", err);
    } finally {
      setLoading(false);
    }
  };

  /* ----------------------------- UI ----------------------------- */

  return (
    <div className="w-full xl:max-w-full sm:max-w-[760px] md:max-w-[820px] ">
      <div className="w-full rounded-[32px] bg-[#1D2125] flex flex-col">
        {/* Input */}
        <div className="relative h-[70px] px-6 flex items-center">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSubmit();
              }
            }}
            className="w-full bg-transparent outline-none text-white text-sm sm:text-base md:text-[18px] placeholder-transparent"
          />

          {/* Animated Placeholder */}
          <AnimatePresence mode="wait">
            {!prompt && (
              <motion.span
                key={placeholderIndex}
                initial={{ y: -15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 10, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute left-6 text-[#7C8186] text-sm sm:text-base md:text-[18px] pointer-events-none"
              >
                {PLACEHOLDERS[placeholderIndex]}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Controls */}
        <div className="flex sm:flex-row sm:items-center sm:justify-between gap-1 md:gap-3 p-3">
          {/* Left Controls */}
          <div className="flex flex-wrap gap-2">
            {CONTROL_MENUS.map((item) => (
              <ControlButton
                key={item.id}
                icon={item.icon}
                label={item.label}
              />
            ))}
            <ControlButton icon="/add.svg" label="Lyrics" wide />
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button className="flex items-center gap-1 px-3 py-2 rounded-full border border-[#303438] bg-[#222629] hover:bg-[#303438] transition">
              <span className="text-white text-sm font-semibold">Tools</span>
              <img src="/chevron.svg" className="h-4 w-4" />
            </button>

            <button
              onClick={handleSubmit}
              disabled={isDisabled}
              className={`h-9 w-9 rounded-full flex items-center justify-center transition ${
                isDisabled
                  ? "bg-[#44484C] opacity-50 cursor-not-allowed"
                  : "bg-white cursor-pointer hover:scale-110"
              }`}
            >
              <img src="/arrow-up.svg" className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------- Subcomponents ----------------------------- */

function ControlButton({
  icon,
  label,
  wide,
}: {
  icon: string;
  label?: string;
  wide?: boolean;
}) {
  const isAttachFile = label === "Attach File";

  return (
    <div
      className={`relative flex items-center justify-center gap-1 rounded-full border border-[#303438] hover:bg-[#303438] transition cursor-pointer group ${
        wide ? "px-3 h-10" : "h-10 w-10"
      }`}
    >
      <img src={icon} className="h-5 w-5" />
      {label === "Lyrics" && (
        <span className="text-white text-sm font-semibold">{label}</span>
      )}

      {label && (
        <span
          className={`absolute opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[#303438] px-3 py-2 rounded-lg text-white text-xs ${
            isAttachFile ? "left-[-90px] top-0 w-max" : "top-12 w-fit"
          }`}
        >
          {label}
        </span>
      )}
    </div>
  );
}
