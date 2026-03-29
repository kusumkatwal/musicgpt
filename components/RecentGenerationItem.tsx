import type { Generation } from "@/store/useGenerationStore";

const IMAGE_SIZE = 60;
export function GenerationItem({
  item,
  onClick,
}: {
  item: Generation;
  onClick: () => void;
}) {
  const isReady = item.progress === 100;

  return (
    <div
      onClick={isReady ? onClick : undefined}
      className={`relative flex items-center gap-3 p-2 group rounded-[24px] ${
        isReady ? "cursor-pointer hover:bg-[#303438]/20" : ""
      }`}
    >
      {/* Hover Overlay */}
      {isReady ? (
        <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition rounded-[24px]">
          <div
            className="h-full w-fit flex items-center justify-self-end px-4 rounded-[24px]"
            style={{
              background:
                "linear-gradient(269.93deg, #1D2125 48.52%, rgba(29, 33, 37, 0) 99.69%)",
            }}
          >
            <div className="flex items-center gap-4">
              <img src="/thumbsup.svg" className="w-6 h-6" alt="like" />
              <img src="/thumbsdown.svg" className="w-6 h-6" alt="dislike" />
              <span className="px-3 text-sm border border-[#5D6165] rounded-[10px] text-[#BFC2C8]">
                {item.version}
              </span>
              <img src="/dots-horizontal.svg" className="w-6 h-6" alt="more" />
            </div>
          </div>
        </div>
      ) : (
        ""
      )}

      {/* Cover */}
      <div
        className="relative flex-shrink-0"
        style={{ width: IMAGE_SIZE, height: IMAGE_SIZE }}
      >
        <img
          src="/group1.png"
          alt="cover"
          className="w-full h-full rounded-[16px] object-cover"
        />

        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
          <img src="/play.svg" className="w-6 h-6" alt="play" />
        </div>
      </div>

      {/* Text */}
      <div className="relative z-10 flex flex-col flex-1 min-w-0">
        <div className="flex gap-3">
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
          <div className="w-[32px] h-[24px] rounded-[6.74px] border-[0.84px] px-[6.74px] border-[#5D6165] flex items-center justify-center">
            <span className="font-[11.79px] leading-[160%] tracking-[0.01em] text-[#BFC2C8]">
              {item.version}
            </span>
          </div>
        </div>

        <span className="text-[#898C92] text-xs sm:text-sm truncate transition">
          {item.status} • {item.progress}%
        </span>
      </div>
    </div>
  );
}
