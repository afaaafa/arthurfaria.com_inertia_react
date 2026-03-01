import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useReelsOptional } from "./ReelsContext";

const containerFade = {
  start: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const fadeIn = {
  start: {
    opacity: 0,
    y: 12,
    transition: { duration: 0.5, ease: "easeInOut" as const },
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export interface ReelOnlyTextTemplateProps {
  title: string;
  children?: ReactNode;
  reelIndex?: number;
}

export function ReelOnlyTextTemplate({
  title,
  children,
  reelIndex,
}: ReelOnlyTextTemplateProps) {
  const reels = useReelsOptional();
  const isActive =
    reels == null || typeof reelIndex !== "number"
      ? true
      : reels.activeReelIndex === reelIndex;

  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-2xl bg-black px-6">
      <motion.div
        className="flex max-w-md flex-col items-center justify-center text-center text-white"
        variants={containerFade}
        initial="start"
        animate={isActive ? "visible" : "start"}
      >
        <motion.p
          className="text-2xl font-instagram font-semibold leading-snug md:text-3xl"
          variants={fadeIn}
        >
          {title}
        </motion.p>
        {children != null && (
          <motion.div
            className="mt-4 text-sm font-roboto leading-relaxed opacity-90"
            variants={fadeIn}
          >
            {children}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
