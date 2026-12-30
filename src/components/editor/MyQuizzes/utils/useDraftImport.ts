import { useCallback, useState } from "react";

import type { DraftImportResult } from "@/types/draft-file";
import type { MyQuizzesImportFailure } from "@/types/my-quizzes";

import { groupImportFailures } from "./groupImportFailures";

// Reads the quiz files the author picked into this browser's drafts, one
// after another; the list shows each new draft through the store. A file that
// fails does not stop the ones after it: the failures are told together, once
// every file was tried.
export const useDraftImport = (
  importFile: (file: File) => Promise<DraftImportResult>,
) => {
  const [isImporting, setIsImporting] = useState(false);
  const [failures, setFailures] = useState<MyQuizzesImportFailure[]>([]);
  const [isBatch, setIsBatch] = useState(false);

  const pick = useCallback(
    async (files: File[]) => {
      const results: { fileName: string; result: DraftImportResult }[] = [];

      setIsImporting(true);
      setIsBatch(files.length > 1);
      setFailures([]);
      for (const file of files) {
        results.push({
          fileName: file.name,
          result: await importFile(file).catch(
            (): DraftImportResult => ({ ok: false, error: "storage" }),
          ),
        });
      }

      setIsImporting(false);
      setFailures(groupImportFailures(results));
    },
    [importFile],
  );
  const dismiss = useCallback(
    (failure: MyQuizzesImportFailure) =>
      setFailures((shown) => shown.filter((other) => other !== failure)),
    [],
  );

  return { isImporting, isBatch, failures, pick, dismiss };
};
