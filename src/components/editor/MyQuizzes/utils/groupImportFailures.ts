import type { DraftImportResult } from "@/types/draft-file";
import type {
  MyQuizzesImportFailure,
  MyQuizzesImportProblem,
} from "@/types/my-quizzes";
import { toImportProblem } from "@/utils/my-quizzes/toImportProblem";

// The files that did not become drafts, by reason, in the order they were
// picked.
export const groupImportFailures = (
  results: { fileName: string; result: DraftImportResult }[],
): MyQuizzesImportFailure[] => {
  const groups = new Map<MyQuizzesImportProblem, string[]>();

  for (const { fileName, result } of results) {
    if (result.ok) continue;

    const problem = toImportProblem(result.error);

    groups.set(problem, [...(groups.get(problem) ?? []), fileName]);
  }

  return Array.from(groups, ([problem, fileNames]) => ({ problem, fileNames }));
};
