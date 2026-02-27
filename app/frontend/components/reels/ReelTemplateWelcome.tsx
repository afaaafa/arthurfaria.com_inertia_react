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

  return (
    <div className="flex h-full items-center justify-center">
      <motion.div
        className="flex w-full flex-col items-center gap-6 rounded-2xl bg-black px-6 py-6 text-white"
        variants={containerStagger}
        initial="start"
        animate={isActive ? "visible" : "start"}
      >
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

          <motion.p
            className="mt-1 text-xs text-white/60 underline decoration-yellow-400 decoration-2"
            variants={itemFadeInUp}
          >
            {email}
          </motion.p>
        </div>

        <div className="mt-6 space-y-5">
          <motion.div
            className="flex flex-wrap justify-center gap-2"
            variants={itemFadeInUp}
          >
            {languages.map((badge) => (
              <motion.span
                key={badge.label}
                className={`border-2 px-3 py-1 text-xs font-bold uppercase ${badge.className}`}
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
                className={`border px-2 py-0.5 text-[10px] font-bold uppercase ${badge.className}`}
                whileHover={{ scale: 1.08 }}
                transition={hoverSpring}
              >
                {badge.label}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            className="mt-4 flex items-center justify-center gap-4"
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
      </motion.div>
    </div>
  );
}
