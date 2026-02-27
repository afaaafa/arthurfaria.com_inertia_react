import { motion } from "framer-motion";
import { useReelsOptional } from "./ReelsContext";

interface Badge {
  label: string;
  className: string;
}

export interface ReelTemplateWelcomeProps {
  reelIndex?: number;
  name: string;
  avatarUrl: string;
  email: string;
  location: string;
  bio: string;
  linkedinUrl: string;
  githubUrl: string;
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
  avatarUrl,
  email,
  location,
  bio,
  linkedinUrl,
  githubUrl,
  languages,
  frameworks,
}: ReelTemplateWelcomeProps) {
  const reels = useReelsOptional();
  const isActive =
    reels == null || typeof reelIndex !== "number"
      ? true
      : reels.activeReelIndex === reelIndex;

  const handleJumpToReel = (targetIndex: number) => {
    if (!reels) return;
    reels.scrollToReel(targetIndex);
  };

  return (
    <div className="flex h-full items-center justify-center">
      <motion.div
        className="relative h-full w-full overflow-hidden rounded-2xl"
        variants={containerStagger}
        initial="start"
        animate={isActive ? "visible" : "start"}
      >
        <motion.div className="relative flex h-full flex-col items-center gap-6 bg-black/80 px-6 py-[30%] text-white">
          <div className="flex flex-col items-center gap-5 text-center">
            <motion.div
              className="flex flex-col items-center gap-3"
              variants={itemFadeInUp}
            >
              <img
                src={avatarUrl}
                alt={name}
                className="h-16 w-16 rounded-full border border-white/20 object-cover"
              />
              <div className="text-center">
                <h1 className="text-2xl font-black tracking-tight">{name}</h1>
                <p className="mt-1 text-xs font-medium text-white/70">
                  {location}
                </p>
              </div>
            </motion.div>

            <motion.p
              className="max-w-md text-sm leading-relaxed text-white/80"
              variants={itemFadeInUp}
            >
              {bio}
            </motion.p>

            {/* Links principais logo abaixo da bio */}
            <motion.div
              className="mt-2 flex items-center justify-center gap-4"
              variants={itemFadeInUp}
            >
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
            </motion.div>

          </div>

          <div className="mt-4 space-y-5">
            <motion.div
              className="flex flex-wrap justify-center gap-2"
              variants={itemFadeInUp}
            >
              {languages.map((badge) => (
                <motion.span
                  key={badge.label}
                  className={`border-2 px-3 py-1 text-xs font-bold uppercase shadow-[0_0_15px_rgba(0,0,0,0.6)] ${badge.className}`}
                  whileHover={{ scale: 1.08 }}
                  transition={hoverSpring}
                >
                  {badge.label}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              className="mx-auto flex max-w-sm flex-wrap justify-center gap-2"
              variants={itemFadeInUp}
            >
              {frameworks.map((badge) => (
                <motion.span
                  key={badge.label}
                  className={`border px-2 py-0.5 text-[10px] font-bold uppercase bg-white/5 backdrop-blur-sm ${badge.className}`}
                  whileHover={{ scale: 1.08 }}
                  transition={hoverSpring}
                >
                  {badge.label}
                </motion.span>
              ))}
            </motion.div>

            {/* Atalhos rápidos para outros reels */}
            <motion.div
              className="mt-[25%] flex flex-wrap items-center justify-center gap-2 text-xs"
              variants={itemFadeInUp}
            >
              <button
                type="button"
                onClick={() => handleJumpToReel(1)}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80 transition hover:border-white/40 hover:bg-white/10"
              >
                Experience
              </button>
              <button
                type="button"
                onClick={() => handleJumpToReel(5)}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80 transition hover:border-white/40 hover:bg-white/10"
              >
                Projects
              </button>
              <button
                type="button"
                onClick={() => handleJumpToReel(4)}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80 transition hover:border-white/40 hover:bg-white/10"
              >
                Education
              </button>
            </motion.div>

            <motion.div
              className="mt-2 flex items-center justify-center text-xs font-medium text-white/40"
              variants={itemFadeInUp}
              animate={{
                y: [0, -3, 0],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <span className="mr-1">or scroll down</span>
              <span className="text-xl leading-none">↓</span>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
