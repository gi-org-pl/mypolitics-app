import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { REVIEW_NOTES } from "./AdminQuizReviewNote.constants";
import type { AdminQuizReviewNoteProps } from "./AdminQuizReviewNote.types";

// What the moderator wrote when the quiz was sent back, turned down or taken
// down, as the person who sent it sees it; nothing without a word.
export const AdminQuizReviewNote = ({
  status,
  note,
}: AdminQuizReviewNoteProps) => {
  const { i18n } = useLingui();
  const headingId = useId();
  const look = REVIEW_NOTES[status];

  if (!look || !note?.trim()) return null;

  return (
    <section
      aria-labelledby={headingId}
      className={`flex flex-col gap-1 rounded-2xl px-4 py-3 ${look.className}`}
    >
      <h3 id={headingId} className="leading-5 font-bold">
        {i18n._(look.heading)}
      </h3>
      <p className="max-w-180 text-sm leading-5 wrap-break-word whitespace-pre-line">
        {note}
      </p>
    </section>
  );
};
