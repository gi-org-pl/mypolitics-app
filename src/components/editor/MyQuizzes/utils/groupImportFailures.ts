import type { DraftImportResult } from "@/types/draft-file";
import type {
  MyQuizzesImportFailure,
  MyQuizzesImportProblem,
} from "@/types/my-quizzes";

// The files that did not become drafts, by reason, in the order they were
// picked. A file that is not a quiz of the editor, one saved by a newer
// editor, and a browser that will not store it each have their own words; any
// other failure counts as not a quiz.
export const groupImportFailures = (
  results: { fileName: string; result: DraftImportResult }[],
): MyQuizzesImportFailure[] => {
  const groups = new Map<MyQuizzesImportProblem, string[]>();

  for (const { fileName, result } of results) {
    if (result.ok) continue;

    const problem =
      result.error === "newer-version" || result.error === "storage"
        ? result.error
        : "not-a-quiz";

    groups.set(problem, [...(groups.get(problem) ?? []), fileName]);
  }

  return Array.from(groups, ([problem, fileNames]) => ({ problem, fileNames }));
};
