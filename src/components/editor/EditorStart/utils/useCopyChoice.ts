import { useMemo, useState } from "react";

import type { DraftCopyPart, QuizDraft } from "@/types/quiz-draft";

import { DEFAULT_COPY_PARTS } from "../EditorStart.constants";
import type { StartCopyChoice } from "../EditorStart.types";

// The parts to copy and the questions picked of the source. A newly chosen
// source starts with all its questions picked; the ticked parts stay.
export const useCopyChoice = (source: QuizDraft | undefined) => {
  const [parts, setParts] =
    useState<ReadonlySet<DraftCopyPart>>(DEFAULT_COPY_PARTS);
  const [picked, setPicked] = useState<{ sourceId: string; ids: string[] }>();
  // One object while nothing changes, so what is derived from it is not
  // computed again on every render.
  const choice = useMemo<StartCopyChoice>(
    () => ({
      parts,
      questionIds:
        source && picked?.sourceId === source.id
          ? picked.ids
          : (source?.questions.map(({ id }) => id) ?? []),
    }),
    [parts, picked, source],
  );

  const togglePart = (part: DraftCopyPart) =>
    setParts((current) => {
      const next = new Set(current);

      if (!next.delete(part)) next.add(part);
      return next;
    });

  const pickQuestions = (ids: string[]) => {
    if (source) setPicked({ sourceId: source.id, ids });
  };

  return { choice, togglePart, pickQuestions };
};
