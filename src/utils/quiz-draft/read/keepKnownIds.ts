import type { QuizDraftNotice } from "@/types/quiz-draft";

// The identifiers of a list that the draft has. Each one dropped is reported
// at its place in the list.
export const keepKnownIds = (
  ids: readonly string[],
  known: ReadonlySet<string>,
  path: string,
  notices: QuizDraftNotice[],
): string[] =>
  ids.filter((id, index) => {
    if (known.has(id)) {
      return true;
    }

    notices.push({ code: "reference-dropped", path: `${path}.${index}` });

    return false;
  });
