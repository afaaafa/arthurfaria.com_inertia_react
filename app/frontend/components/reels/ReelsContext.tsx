import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export interface ReelsContextValue {
  activeReelIndex: number;
  scrollToReel: (index: number) => void;
}

const ReelsContext = createContext<ReelsContextValue | null>(null);

export interface ReelsProviderProps {
  children: ReactNode;
  reelCount: number;
}

export function ReelsProvider({ children, reelCount }: ReelsProviderProps) {
  const [activeReelIndex, setActiveReelIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLElement | null>(null);

  const scrollToReel = useCallback(
    (index: number) => {
      const el = scrollContainerRef.current;
      if (!el) return;
      const i = Math.max(0, Math.min(index, reelCount - 1));
      const top = i * el.clientHeight;
      el.scrollTo({ top, behavior: "smooth" });
    },
    [scrollContainerRef, reelCount]
  );

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el || reelCount <= 0) return;

    const updateActive = () => {
      const index = Math.round(el.scrollTop / el.clientHeight);
      setActiveReelIndex((prev) => {
        const next = Math.max(0, Math.min(index, reelCount - 1));
        return next !== prev ? next : prev;
      });
    };

    updateActive();
    el.addEventListener("scroll", updateActive, { passive: true });
    return () => el.removeEventListener("scroll", updateActive);
  }, [scrollContainerRef, reelCount]);

  return (
    <ReelsContext.Provider value={{ activeReelIndex, scrollToReel }}>
      <section
        ref={scrollContainerRef}
        className="flex min-h-0 flex-1 flex-col items-center overflow-y-auto overflow-x-hidden snap-y snap-mandatory overscroll-y-none text-whit"
      >
        {children}
      </section>
    </ReelsContext.Provider>
  );
}

export function useReels(): ReelsContextValue {
  const ctx = useContext(ReelsContext);
  if (ctx == null) {
    throw new Error("useReels must be used within a ReelsProvider");
  }
  return ctx;
}

export function useReelsOptional(): ReelsContextValue | null {
  return useContext(ReelsContext);
}
