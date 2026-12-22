import type { ReactNode } from "react";

interface ShortResultsBlockProps {
  testId: string;
  className: string; // the layout of the content
  zoom?: number; // of the content alone: the shape of the block stays
  children: ReactNode;
}

// A white block of the card. Where the card has room its content is drawn
// larger as a whole, because the bars and the marks have one size of their own.
export const ShortResultsBlock = ({
  testId,
  className,
  zoom = 1,
  children,
}: ShortResultsBlockProps) => (
  <div className={`min-w-0 rounded-2xl bg-white ${zoom > 1 ? "p-6" : "p-4"}`}>
    <div
      data-testid={testId}
      className={className}
      style={zoom > 1 ? { zoom } : undefined}
    >
      {children}
    </div>
  </div>
);
