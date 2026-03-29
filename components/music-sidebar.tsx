"use client";

import { useState } from "react";

/* ----------------------------- Data ----------------------------- */

const navItems = [
  { id: 1, title: "Home", icon: "/home.svg" },
  { id: 2, title: "Create", icon: "/star.svg" },
  { id: 3, title: "Explore", icon: "/compass-03 1.svg" },
];

const libItems = [
  { id: 1, title: "Profile", icon: "/profile.svg" },
  { id: 2, title: "Liked", icon: "/like.svg" },
  { id: 3, title: "New playlist", icon: "/plus.svg" },
];

/* ----------------------------- Reusable ----------------------------- */

const SidebarItem = ({ icon, title }: { icon: string; title: string }) => (
  <div className="flex items-center gap-2 px-4 py-2 rounded-full transition hover:bg-[#FFFFFF17] cursor-pointer">
    <img src={icon} className="w-5 h-5" alt={title} />
    <span className="text-white text-sm font-medium">{title}</span>
  </div>
);

const Section = ({
  children,
  title,
}: {
  children: React.ReactNode;
  title?: string;
}) => (
  <div className="flex flex-col gap-2">
    {title && (
      <span className="px-4 text-white/50 text-sm font-medium">{title}</span>
    )}
    {children}
  </div>
);

/* ----------------------------- Main ----------------------------- */

export function MusicSidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* ✅ Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-4 left-4 z-[60] md:hidden bg-[#1D2125] p-2 rounded-md"
        aria-label="Open Menu"
      >
        ☰
      </button>

      {/* ✅ Overlay (mobile only) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[55] md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* ✅ Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-[60] h-screen w-[240px]
          bg-[#FFFFFF08] backdrop-blur-md flex flex-col justify-between p-4
          transform transition-transform duration-300
          
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        {/* Top Section */}
        <div className="flex flex-col gap-6">
          {/* Logo */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img src="/Subtract.svg" className="w-8 h-8" alt="logo" />
              <p className="text-white font-medium text-base">MusicGPT</p>
            </div>

            {/* Close button (mobile) */}
            <button
              onClick={() => setIsOpen(false)}
              className="md:hidden text-white text-xl"
            >
              ✕
            </button>
          </div>

          {/* Search */}
          <button className="flex items-center justify-between rounded-full border border-white/10 px-4 py-2 text-sm text-white/50 hover:border-white/20">
            <span className="flex items-center gap-2">
              <img src="/search.svg" alt="search" className="w-4 h-4" />
              <span className="text-white text-sm">Search</span>
            </span>
            <span className="flex items-center gap-1 text-white/30 text-xs">
              <img src="/icon1.svg" alt="key" className="w-4 h-4" />K
            </span>
          </button>

          {/* Main Menu */}
          <Section>
            {navItems.map((item) => (
              <SidebarItem key={item.id} {...item} />
            ))}
          </Section>

          {/* Library */}
          <Section title="Library">
            {libItems.map((item) => (
              <SidebarItem key={item.id} {...item} />
            ))}
          </Section>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col gap-4">
          <div
            className="rounded-xl p-3 text-xs"
            style={{
              background: `
                linear-gradient(233.67deg, rgba(48, 7, 255, 0.29) -2.43%, rgba(209, 40, 150, 0.27) 58.32%, rgba(255, 86, 35, 0.25) 98.83%),
                #1D2125
              `,
            }}
          >
            <p className="text-white font-semibold">Model v6 Pro is here!</p>
            <p className="text-white/70">
              Pushing boundaries to the world’s best AI music model
            </p>
          </div>

          <div className="flex flex-wrap gap-2 text-xs text-white/50">
            {["Pricing", "Affiliate", "API", "About", "Terms", "Privacy"].map(
              (item) => (
                <span key={item} className="hover:text-white cursor-pointer">
                  {item}
                </span>
              ),
            )}

            <span className="flex items-center gap-1 cursor-pointer">
              <img src="/flag.svg" alt="flag" className="w-3 h-3" />
              EN
              <img src="/chevron.svg" alt="dropdown" className="w-3 h-3" />
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}
