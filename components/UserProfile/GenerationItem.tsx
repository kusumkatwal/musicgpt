import { motion, AnimatePresence, progress } from "framer-motion";
import { LoaderOne } from "../generation-loading/LoaderOne";
import { LoaderTwo } from "../generation-loading/LoaderTwo";
import { LoaderThree } from "../generation-loading/LoaderThree";
import { LoaderFour } from "../generation-loading/LoaderFour";
import { LoaderFive } from "../generation-loading/LoaderFive";
import { LoaderSix } from "../generation-loading/LoaderSix";
import { PulsatingDot } from "./PulsatingDot";
import type { Generation } from "@/store/useGenerationStore";

const PROGRESS_BAR_GRADIENT =
  "linear-gradient(270deg, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.00) 100%)";

type GenerationItemProps = {
  item: Generation;
  hoveredItemId: string | null;
  setHoveredItemId: (id: string | null) => void;
  onClick: () => void;
};
export function GenerationItem({
  item,
  hoveredItemId,
  setHoveredItemId,
  onClick,
}: GenerationItemProps) {
  const getLoader = (progress: number) => {
    if (progress >= 100)
      return (
        <img
          src="/group1.png"
          alt="Completed"
          className="w-16 h-16 rounded-[20px] p-[1px]"
        />
      );
    if (progress >= 90) return <LoaderFive />;
    if (progress >= 75) return <LoaderFour />;
    if (progress >= 50) return <LoaderThree />;
    if (progress >= 25) return <LoaderTwo />;
    return <LoaderOne />;
  };

  const getLoaderKey = (progress: number) => {
    if (progress >= 100) return "completed";
    if (progress >= 90) return "five";
    if (progress >= 75) return "four";
    if (progress >= 50) return "three";
    if (progress >= 25) return "two";
    return "one";
  };
  return (
    <div
      key={item.id}
      onClick={onClick}
      className={`relative p-2 rounded-[10.11px] gap-[10.11px] flex items-center justify-between transition-all duration-200 ${
        item.progress === 100 ? "cursor-pointer hover:bg-[#303438]/30" : ""
      }`}
      {...(item.progress === 100 && {
        onMouseEnter: () => setHoveredItemId(item.id),
        onMouseLeave: () => setHoveredItemId(null),
      })}
    >
      <div
        className="absolute inset-0 -z-10 transition-all duration-300"
        style={{
          background: PROGRESS_BAR_GRADIENT,
          width: `${item.progress}%`,
        }}
      />

      <div className="relative">
        {item.progress === 100 ? <PulsatingDot top={0} left={0} /> : ""}
        <AnimatePresence mode="wait">
          <motion.div
            key={getLoaderKey(item.progress)}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{
              delay: 0.001,
              duration: 1.8,
              ease: "linear",
            }}
          >
            {getLoader(item.progress)}
          </motion.div>
        </AnimatePresence>
        {hoveredItemId === item.id && item.progress === 100 && (
          <div className="absolute inset-0 flex items-center justify-center bg-opacity-50 rounded-full transition-opacity duration-200 z-10">
            <img src="/play.svg" alt="Play" className="w-6 h-6" />
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 overflow-hidden">
        <span
          className={`text-[16px] font-['Inter'] bg-clip-text text-transparent truncate ${item.progress === 100 ? "text-white" : ""}`}
          style={{
            backgroundImage:
              "linear-gradient(90deg, #5D6165 56%, #BFC2C8 78%, #5D6165 100%)",
            backgroundSize: "200% 100%",
            animation: "gradientShift 4s ease infinite",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          {item.progress === 100 ? item.songTitle : item.prompt}
        </span>
        <span className="text-[#5D6165] text-[14px] truncate overflow-hidden">
          {item.status}
        </span>
      </div>

      {hoveredItemId === item.id && item.progress === 100 ? (
        <div className="flex gap-2 transition-opacity duration-200">
          <img
            src="/thumbsup.svg"
            alt="Like"
            className="w-6 h-6 cursor-pointer"
          />
          <img
            src="/thumbsdown.svg"
            alt="Dislike"
            className="w-6 h-6 cursor-pointer"
          />
          <img
            src="/download.svg"
            alt="Download"
            className="w-6 h-6 cursor-pointer"
          />
        </div>
      ) : (
        <div className="w-[32px] h-[24px] rounded-[6.74px] border-[0.84px] px-[6.74px] border-[#5D6165] flex items-center justify-center">
          <span className="font-[11.79px] leading-[160%] tracking-[0.01em] text-[#BFC2C8]">
            {item.version}
          </span>
        </div>
      )}
    </div>
  );
}
