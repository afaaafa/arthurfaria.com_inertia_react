import type { ReactNode } from 'react';

export interface ReelCardProps {
  children: ReactNode;
  className?: string;
}

export function ReelCard({ children, className = '' }: ReelCardProps) {
  return (    
    <div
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
    </div>
  );
}