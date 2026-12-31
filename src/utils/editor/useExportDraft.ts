import { useCallback } from "react";

import { exportDraft } from "@/services/draft-store/utils/exportDraft";
import { sendFileDownloaded } from "@/utils/analytics/sendFileDownloaded";
import { downloadTextFile } from "@/utils/file/downloadTextFile";

import { useEditorDraft } from "./useEditorDraft";

// Saves the open draft as a `.json` file - the version in memory, so after a
// failed save or a conflict the unsaved edits are in the file too.
export const useExportDraft = (): (() => Promise<void>) => {
  const { draft, store } = useEditorDraft();

  return useCallback(async () => {
    const { fileName, content } = await exportDraft(draft, store);

    downloadTextFile(fileName, content);
    sendFileDownloaded("quiz-draft");
  }, [draft, store]);
};
