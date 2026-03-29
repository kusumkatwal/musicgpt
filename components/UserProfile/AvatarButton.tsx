"use client";
import { useGenerationStore } from "@/store/useGenerationStore";
import { PulsatingDot } from "./PulsatingDot";

const AVATAR_SIZE = 40;
export function AvatarButton() {
  const isClicked = useGenerationStore((state) => state.isProfileOpen);
  const setProfileOpen = useGenerationStore((state) => state.setProfileOpen);
  return (
    <div
      className="fixed z-10000 cursor-pointer"
      style={{ width: AVATAR_SIZE, height: AVATAR_SIZE, top: 16, right: 16 }}
      onClick={() => setProfileOpen(!isClicked)}
      aria-label="User profile"
    >
      {/* Gradient ring SVG — full 40×40 */}
      <svg
        width={AVATAR_SIZE}
        height={AVATAR_SIZE}
        viewBox={`0 0 ${AVATAR_SIZE} ${AVATAR_SIZE}`}
        className="absolute inset-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="ringGrad"
            x1="0"
            y1={AVATAR_SIZE}
            x2={AVATAR_SIZE}
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#C800FF" />
            <stop offset="30%" stopColor="#FF2C9B" />
            <stop offset="62%" stopColor="#FF7B00" />
            <stop offset="82%" stopColor="#FF8504" />
            <stop offset="100%" stopColor="#FFD363" />
          </linearGradient>
        </defs>
        <circle
          cx={AVATAR_SIZE / 2}
          cy={AVATAR_SIZE / 2}
          r={AVATAR_SIZE / 2 - 1}
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth="2"
        />
      </svg>

      {/* Avatar circle — inset 2px for the ring */}
      <div
        className="absolute rounded-full bg-[#16191C] shadow-[0px_4px_32.6px_-13px_#AA00FF] flex items-center justify-center"
        style={{
          top: 2,
          left: 2,
          width: AVATAR_SIZE - 4,
          height: AVATAR_SIZE - 4,
        }}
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

      <PulsatingDot top={-2} left={26} />
    </div>
  );
}
