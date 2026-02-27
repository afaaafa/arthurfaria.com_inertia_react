import { useEffect, useRef } from "react";
import { useReelsOptional } from "./ReelsContext";

export interface ReelVideoProps {
  reelIndex: number;
  src: string;
  className?: string;
}

export function ReelVideo({ reelIndex, src, className = "" }: ReelVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reels = useReelsOptional();
  const isActive =
    reels != null ? reels.activeReelIndex === reelIndex : true;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive) {
      video.play().catch(() => {
      });
    } else {
      video.pause();
    }
  }, [isActive]);

  return (
    <video
      ref={videoRef}
      src={src}
      muted
      loop
      playsInline
      className={className}
      aria-hidden
    />
  );
}
