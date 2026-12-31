import { useState } from "react";

import { readDraftFile } from "@/services/draft-store/utils/readDraftFile";
import { storeFileImages } from "@/services/draft-store/utils/storeFileImages";
import type { MyQuizzesImportProblem } from "@/types/my-quizzes";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { readFileText } from "@/utils/file/readFileText";
import { toImportProblem } from "@/utils/my-quizzes/toImportProblem";

import type { PickedDraftFile } from "../BasicsReplace.types";

// The file whose content may replace the draft's: read and checked when it is
// picked, and taken - its images first - only once the author confirms. A
// file that is refused, or whose images the browser does not store, changes
// nothing.
export const useReplaceFile = () => {
  const { draft, store, replaceContent } = useEditorDraft();
  const [picked, setPicked] = useState<PickedDraftFile>();
  const [isAsking, setIsAsking] = useState(false); // the file stays while the dialog closes
  const [problem, setProblem] = useState<MyQuizzesImportProblem>();

  const pick = async (files: File[]) => {
    const file = await readFileText(files);

    if (!file) return;

    setProblem(undefined);

    if ("isUnreadable" in file) {
      setProblem(toImportProblem("not-json"));
      return;
    }

    const read = readDraftFile(file.text);

    if (!read.ok) {
      setProblem(toImportProblem(read.error));
      return;
    }

    setPicked({ fileName: file.name, file: read, current: draft });
    setIsAsking(true);
  };

  const confirm = async () => {
    if (!picked) return;

    setIsAsking(false);

    try {
      const content = await storeFileImages(picked.file, store, draft.id);

      replaceContent(content, picked.fileName);
    } catch {
      setProblem(toImportProblem("storage"));
    }
  };

  return {
    picked,
    isAsking,
    problem,
    pick,
    confirm,
    cancel: () => setIsAsking(false),
    dismissProblem: () => setProblem(undefined),
  };
};
