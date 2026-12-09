import { useId } from "react";

import type { StartAiPreviewPartProps } from "./StartAiPreviewPart.types";

// One part of the preview: its name over what the quiz has of it, and how
// many more there are; a dash, as in the summary, when it has none - the
// editor will list what is missing.
export const StartAiPreviewPart = ({
  name,
  isEmpty,
  more,
  children,
}: StartAiPreviewPartProps) => {
  const nameId = useId();

  return (
    <div role="group" aria-labelledby={nameId} className="flex flex-col gap-2">
      <span
        id={nameId}
        className="text-sm leading-5 font-medium text-gi-primary/60"
      >
        {name}
      </span>
      {isEmpty ? (
        <span className="text-base leading-5 text-gi-primary/50">-</span>
      ) : (
        children
      )}
      {more && (
        <span className="text-sm leading-5 text-gi-primary/70">{more}</span>
      )}
    </div>
  );
};
