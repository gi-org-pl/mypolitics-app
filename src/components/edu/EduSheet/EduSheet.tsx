import { useId } from "react";

import type { EduSheetProps } from "./EduSheet.types";

// A page of a printed material as a preview: a white sheet in the A4
// proportion with a soft shadow and the material's real text set small, cut
// off at the bottom edge. The tag in its corner says what the preview is -
// the content draft, until the designer's page replaces it. The caption
// comes first and names the figure.
export const EduSheet = ({ tag, title, children }: EduSheetProps) => {
  const captionId = useId();

  return (
    <figure
      aria-labelledby={captionId}
      className="relative aspect-[210/297] w-full max-w-90 overflow-hidden rounded-md bg-white p-6 text-gi-primary shadow-lg ring-1 ring-gi-primary/10"
    >
      <figcaption
        id={captionId}
        className="mt-6 mb-3 font-(family-name:--font-family-poppins) text-base leading-5.5 font-bold"
      >
        {title}
      </figcaption>
      <span className="absolute top-3 right-3 rounded-full bg-gi-light-gray px-2.5 py-1 text-xs leading-4 font-bold text-gi-dark-gray">
        {tag}
      </span>
      <div className="flex flex-col gap-2 text-[11px] leading-4">
        {children}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-white to-transparent"
      />
    </figure>
  );
};
