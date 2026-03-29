import { PromptInput } from "@/components/main/prompt-input";
import { RecentGenerations } from "@/components/recent-generations";
import GlowBar from "@/components/main/GlowBar";
export function Main() {
  return (
    <main className="ml-0 md:ml-[240px] flex flex-col min-h-screen px-2 sm:px-4 md:px-6 lg:px-8">
      {/* Top Section (FIXED POSITION FEEL) */}
      <div className="flex justify-center py-16 sm:py-24 md:py-32 lg:py-48 shrink-0">
        <div className="w-full max-w-[95vw] sm:max-w-[90vw] md:max-w-[820px] flex flex-col items-center gap-4 sm:gap-6 text-center">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-semibold text-[#E4E6E8] px-2">
            What Song to Create?
          </h1>

          <GlowBar />

          <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 text-xs sm:text-sm text-[#FFFFFF40] px-2">
            <span>MusicGPT v6 Pro</span>
            <span className="hidden sm:inline">
              - Our latest AI audio model
            </span>
            <span className="underline cursor-pointer">Example prompts</span>
          </div>
        </div>
      </div>

      {/* Bottom Section (GROWS DOWN ONLY) */}
      <div className="flex justify-center pb-8 sm:pb-10 md:pb-14 mt-6 sm:mt-8 md:mt-10">
        <RecentGenerations />
      </div>
    </main>
  );
}
