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
  isMuted: boolean;
  setMuted: (muted: boolean) => void;
  registerActiveVideo: (video: HTMLVideoElement | null) => void;
}

const ReelsContext = createContext<ReelsContextValue | null>(null);

export interface ReelsProviderProps {
  children: ReactNode;
  reelCount: number;
}

export function ReelsProvider({ children, reelCount }: ReelsProviderProps) {
  const [activeReelIndex, setActiveReelIndex] = useState(0);
  const [isMuted, setMutedState] = useState(true);
  const scrollContainerRef = useRef<HTMLElement | null>(null);
  const activeVideoRef = useRef<HTMLVideoElement | null>(null);

  const setMuted = useCallback((muted: boolean) => {
    setMutedState(muted);
    if (!muted && activeVideoRef.current) {
      activeVideoRef.current.muted = false;
      activeVideoRef.current.play().catch(() => {});
    }
  }, []);

  const registerActiveVideo = useCallback((video: HTMLVideoElement | null) => {
    activeVideoRef.current = video;
  }, []);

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
    <ReelsContext.Provider value={{ activeReelIndex, scrollToReel, isMuted, setMuted, registerActiveVideo }}>
      <section
        ref={scrollContainerRef}
        className="font-roboto flex min-h-0 flex-1 flex-col items-center overflow-y-auto overflow-x-hidden snap-y snap-mandatory overscroll-y-none text-white"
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
