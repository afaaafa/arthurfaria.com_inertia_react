import type { ReactNode } from 'react';
import { LikeButton } from './LikeButton';
import { MuteToggle } from './MuteToggle';

export interface ReelCardProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function ReelCard({ children, className = '', id }: ReelCardProps) {
  return (
    <div
      id={id}
      className={`
        relative flex flex-col items-center justify-center
        w-full max-w-[540px] 
        h-full shrink-0 rounded-2xl          
        snap-start snap-always
        border border-[#222427] bg-black 
        ${className}
      `.trim()}
    >
      <div className="w-full h-full shadow-[0_4px_50px_20px_rgba(0,0,80,0.1)]">
        {children}
      </div>

      <div
        className="
          pointer-events-none
          absolute -right-12 top-[65%] -translate-y-1/2
          flex flex-col items-center gap-3
        "
      >
        <MuteToggle className="pointer-events-auto" />
        <LikeButton className="pointer-events-auto" />
      </div>
    </div>
  );
}