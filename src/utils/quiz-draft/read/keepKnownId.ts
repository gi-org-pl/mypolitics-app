import type { QuizDraftNotice } from "@/types/quiz-draft";

// One optional identifier: kept when the draft has it, else null, reported.
export const keepKnownId = (
  id: string | null,
  known: ReadonlySet<string>,
  path: string,
  notices: QuizDraftNotice[],
): string | null => {
  if (id === null || known.has(id)) {
    return id;
  }

  notices.push({ code: "reference-dropped", path });

  return null;
};
