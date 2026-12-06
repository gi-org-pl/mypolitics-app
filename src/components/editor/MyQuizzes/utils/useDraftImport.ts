import { useCallback, useState } from "react";

import type { DraftImportResult } from "@/types/draft-file";
import type { MyQuizzesImportProblem } from "@/types/my-quizzes";

// Reads a quiz file the author picked into this browser's drafts; the list
// shows the new draft through the store. A file that is not a quiz of the
// editor, one saved by a newer editor, and a browser that will not store it
// each have their own words; any other failure counts as not a quiz.
export const useDraftImport = (
  importFile: (file: File) => Promise<DraftImportResult>,
) => {
  const [isImporting, setIsImporting] = useState(false);
  const [problem, setProblem] = useState<MyQuizzesImportProblem>();

  const pick = useCallback(
    async (file: File) => {
      setIsImporting(true);
      setProblem(undefined);
      const imported = await importFile(file).catch(
        (): DraftImportResult => ({ ok: false, error: "storage" }),
      );

      setIsImporting(false);
      if (imported.ok) return;

      setProblem(
        imported.error === "newer-version" || imported.error === "storage"
          ? imported.error
          : "not-a-quiz",
      );
    },
    [importFile],
  );
  const dismiss = useCallback(() => setProblem(undefined), []);

  return { isImporting, problem, pick, dismiss };
};
