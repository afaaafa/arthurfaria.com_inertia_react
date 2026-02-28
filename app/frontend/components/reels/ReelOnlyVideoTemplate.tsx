import type { ReactNode } from "react";

export interface ReelOnlyVideoTemplateProps {
  title: string;
  children?: ReactNode;
  videoContent: ReactNode;
}

export function ReelOnlyVideoTemplate({
  title,
  children,
  videoContent,
}: ReelOnlyVideoTemplateProps) {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-2xl bg-black">
      <div className="absolute inset-0">
        {videoContent}
      </div>

      <div
        className="absolute inset-x-0 bottom-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/50 to-transparent pt-16 pb-6 px-5"
        aria-hidden
      >
        <p className="text-lg font-bold leading-snug text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
          {title}
        </p>
        {children != null && (
          <div className="mt-3 text-sm leading-relaxed text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
