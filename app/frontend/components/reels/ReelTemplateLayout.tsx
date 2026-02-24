import type { ReactNode } from 'react';

export interface ReelTemplateLayoutProps {
  upperContent: ReactNode;
  lowerContent: ReactNode;
}

export function ReelTemplateLayout({ upperContent, lowerContent }: ReelTemplateLayoutProps) {
  return (
    <div className="flex flex-col h-full bg-blue-5">
      <div className="h-1/2 rounded-t-2xl">
          {upperContent}
        </div>

        <div className="h-1/2 rounded-b-2xl">
          {lowerContent}
        </div>
    </div>
  );
}
