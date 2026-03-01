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
  const isMuted = reels?.isMuted ?? true;
  const shouldMute = !isActive || isMuted;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive) {
      reels?.registerActiveVideo(video);
      video.muted = shouldMute;
      video.loop = true;
      video.play().catch(() => {});
    } else {
      reels?.registerActiveVideo(null);
      video.pause();
      video.muted = true;
    }

    return () => {
      if (isActive) reels?.registerActiveVideo(null);
    };
  }, [isActive, shouldMute, reels]);

  return (
    <video
      ref={videoRef}
      src={src}
      muted={shouldMute}
      loop
      playsInline
      className={className}
      aria-hidden
    />
  );
}
