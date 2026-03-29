"use client";

import { useGenerationStore } from "@/store/useGenerationStore";
import { useState, useEffect } from "react";
import type { Generation } from "@/store/useGenerationStore";

import { AvatarButton } from "./AvatarButton";
import { UserProfile } from "./UserProfile";
import { AnimatePresence } from "framer-motion";

export function UserAvatar() {
  const isClicked = useGenerationStore((state) => state.isProfileOpen);

  return (
    <>
      {/* Avatar Button */}

      <AvatarButton />
      <AnimatePresence>{isClicked && <UserProfile />}</AnimatePresence>
    </>
  );
}
