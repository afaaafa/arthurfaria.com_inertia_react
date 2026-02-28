import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useReelsOptional } from "./ReelsContext";
import { ReelTemplateLayout } from "./ReelTemplateLayout";

const containerStagger = {
  start: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemFadeInUp = {
  start: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

const achievementsStagger = {
  start: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.15,
    },
  },
};

export interface ReelTemplateExperienceProps {
  reelIndex?: number;
  roleTitle: string;
  company: string;
  period?: string;
  tag?: string;
  tagColor?: string;
  achievements: string[];
  lowerContent: ReactNode;
}

export function ReelTemplateExperience({
  reelIndex,
  roleTitle,
  company,
  period,
  tag,
  tagColor,
  achievements,
  lowerContent,
}: ReelTemplateExperienceProps) {
  const reels = useReelsOptional();
  const isActive =
    reels == null || typeof reelIndex !== "number"
      ? true
      : reels.activeReelIndex === reelIndex;

  const hasCaption =
    (period != null && period !== "") || (tag != null && tag !== "");

  return (
    <ReelTemplateLayout
      upperContent={
        <div className="flex h-full min-h-0 w-full items-center justify-center px-6 py-8">
          <motion.div
            className="flex w-full max-w-md flex-col text-white"
            variants={containerStagger}
            initial="start"
            animate={isActive ? "visible" : "start"}
          >
            <motion.p className="text-base font-normal opacity-90" variants={itemFadeInUp}>
              {roleTitle}
            </motion.p>
            <motion.p className="mt-1 text-3xl font-bold" variants={itemFadeInUp}>
              {company}
            </motion.p>
            <motion.div className="mt-4 border-t border-neutral-600" aria-hidden variants={itemFadeInUp} />
            <motion.ul
              className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed opacity-95"
              variants={achievementsStagger}
            >
              {achievements.map((item, i) => (
                <motion.li key={i} variants={itemFadeInUp}>
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      }
      lowerContent={
        <div className="relative h-full w-full">
          <div className="absolute inset-0">{lowerContent}</div>
          {hasCaption && (
            <div
              className="rounded-b-2xl absolute inset-x-0 bottom-0 flex flex-col gap-1.5 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-5 pb-4 pt-10"
              aria-hidden
            >
              {period != null && period !== "" && (
                <p className="text-sm text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                  {period}
                </p>
              )}
              {tag != null && tag !== "" && (
                <span
                  className={`inline-flex w-fit rounded-full ${tagColor ?? "bg-red-600"} px-2.5 py-0.5 text-xs font-medium text-white`}
                >
                  {tag}
                </span>
              )}
            </div>
          )}
        </div>
      }
    />
  );
}
