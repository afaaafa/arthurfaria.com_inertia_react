import { useReelsOptional } from "./ReelsContext";

export interface MuteToggleProps {
  className?: string;
}

export function MuteToggle({ className = "" }: MuteToggleProps) {
  const reels = useReelsOptional();
  const isMuted = reels?.isMuted ?? true;

  if (reels == null) return null;

  const handleClick = () => reels.setMuted(!isMuted);

  const iconSrc = isMuted ? "/Mute.svg" : "/Unmute.svg";

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={isMuted ? "Unmute" : "Mute"}
      aria-pressed={!isMuted}
      className={`
        inline-flex h-10 w-10 items-center justify-center
        transition-transform duration-150 ease-out
        hover:scale-105 active:scale-95
        ${className}
      `.trim()}
    >
      <img
        src={iconSrc}
        alt=""
        className="h-6 w-6"
        width={24}
        height={24}
      />
    </button>
  );
}
