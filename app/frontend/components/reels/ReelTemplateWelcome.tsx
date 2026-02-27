import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useReelsOptional } from "./ReelsContext";
import { ReelTemplateLayout } from "./ReelTemplateLayout";

interface Badge {
  label: string;
  className: string;
}

export interface ReelTemplateWelcomeProps {
  reelIndex?: number;
  name: string;
  email: string;
  location: string;
  linkedinUrl: string;
  githubUrl: string;
  lowerContent: ReactNode;
  languages: Badge[];
  frameworks: Badge[];
}

const containerStagger = {
  start: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemFadeInUp = {
  start: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const hoverSpring = { type: "spring" as const, stiffness: 400, damping: 17 };

export function ReelTemplateWelcome({
  reelIndex,
  name,
  email,
  location,
  linkedinUrl,
  githubUrl,
  lowerContent,
  languages,
  frameworks,
}: ReelTemplateWelcomeProps) {
  const reels = useReelsOptional();
  const isActive =
    reels == null || typeof reelIndex !== "number"
      ? true
      : reels.activeReelIndex === reelIndex;

  return (
    <ReelTemplateLayout
      upperContent={
        <motion.div
          className="flex h-full flex-col justify-center rounded-t-2xl bg-black text-center"
          variants={containerStagger}
          initial="start"
          animate={isActive ? "visible" : "start"}
        >
          <motion.div
            className="relative inline-block"
            variants={itemFadeInUp}
            whileHover={{ scale: 1.03 }}
            transition={hoverSpring}
          >
            <h1 className="relative z-10 text-5xl font-black uppercase tracking-tighter text-white">
              {name}
            </h1>
          </motion.div>

          <motion.p
            className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm font-medium"
            variants={itemFadeInUp}
            whileHover={{ scale: 1.02 }}
            transition={hoverSpring}
          >
            <span className="underline decoration-yellow-400 decoration-2 text-white">{email}</span>
            <span className="rounded-full border-2 border-black bg-yellow-400 px-2 py-0.5 text-xs font-bold uppercase text-yellow-950">
              {location}
            </span>
          </motion.p>

          <motion.div className="mt-6 space-y-4" variants={itemFadeInUp}>
            <div className="flex flex-wrap justify-center gap-2">
              {languages.map((badge) => (
                <motion.span
                  key={badge.label}
                  className={`border-2 px-3 py-1 font-bold ${badge.className}`}
                  whileHover={{ scale: 1.08 }}
                  transition={hoverSpring}
                >
                  {badge.label}
                </motion.span>
              ))}
            </div>
            <div className="mx-auto mt-6 flex max-w-sm flex-wrap justify-center gap-2">
              {frameworks.map((badge) => (
                <motion.span
                  key={badge.label}
                  className={`border px-2 py-0.5 text-[10px] font-bold uppercase ${badge.className}`}
                  whileHover={{ scale: 1.08 }}
                  transition={hoverSpring}
                >
                  {badge.label}
                </motion.span>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-center gap-4">
              <motion.a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.95 }}
                transition={hoverSpring}
              >
                <img src="/linkedin.svg" alt="LinkedIn" className="h-8 w-8" />
              </motion.a>
              <motion.a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.95 }}
                transition={hoverSpring}
              >
                <img src="/github.svg" alt="GitHub" className="h-8 w-8" />
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      }
      lowerContent={lowerContent}
    />
  );
}
