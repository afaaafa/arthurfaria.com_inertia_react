import { useState } from "react";

export interface LikeButtonProps {
  className?: string;
}

export function LikeButton({ className = "" }: LikeButtonProps) {
  const [liked, setLiked] = useState(false);

  const iconSrc = liked ? "/Unlike.svg" : "/Like.svg";

  return (
    <button
      type="button"
      aria-pressed={liked}
      aria-label={liked ? "Remove like" : "Like"}
      onClick={() => setLiked((prev) => !prev)}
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
        width={32}
        height={32}
      />
    </button>
  );
}

