import type { ReactNode } from "react";

export interface ReelOnlyVideoTemplateProps {
  title?: string;
  subtitle?: string;
  children?: ReactNode;
  videoContent: ReactNode;
}

export function ReelOnlyVideoTemplate({
  title,
  subtitle,
  children,
  videoContent,
}: ReelOnlyVideoTemplateProps) {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-2xl bg-black">
      <div className="absolute inset-0">
        {videoContent}
      </div>

      {title != null && title !== "" && (
        <div className="absolute inset-x-0 top-0 pt-[60%] px-5">
          <p className="text-2xl text-center font-instagram font-semibold leading-snug text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
            {title}
          </p>
        </div>
      )}

      {(subtitle != null && subtitle !== "") || children != null ? (
        <div
          className="absolute inset-x-0 bottom-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/50 to-transparent pt-16 pb-6 px-5"
          aria-hidden
        >
          {subtitle != null && subtitle !== "" && (
            <p className="text-lg font-bold leading-snug text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
              {subtitle}
            </p>
          )}
          {children != null && (
            <div className={`text-sm leading-relaxed text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] ${subtitle != null && subtitle !== "" ? "mt-3" : ""}`}>
              {children}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
