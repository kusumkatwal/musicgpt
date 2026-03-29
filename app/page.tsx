"use client";

import { motion } from "framer-motion";
import { MusicSidebar } from "@/components/music-sidebar";
import { Main } from "@/components/main/main";
import { UserAvatar } from "@/components/UserProfile/user-avatar";

export default function MusicGPTPage() {
  return (
    <div className=" ">
      <MusicSidebar />
      <UserAvatar />
      <Main />
    </div>
  );
}
