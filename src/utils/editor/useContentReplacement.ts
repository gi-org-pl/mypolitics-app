import { useCallback, useRef, useState } from "react";

import type {
  AutosavedDraft,
  ContentReplacement,
  DraftReplacement,
} from "@/types/editor";
import type { QuizDraft } from "@/types/quiz-draft";
import { replaceDraftContent } from "@/utils/quiz-draft/operations/replaceDraftContent";

// Takes the content of a file into the open draft as one edit, saved like any
// other, and keeps the content it replaced until the editor is closed: the
// two can be swapped there and back, so the edits made since are not lost
// either. A draft that takes no edits is left as it is.
export const useContentReplacement = (
  editor: Pick<AutosavedDraft, "draft" | "status" | "apply">,
): ContentReplacement & { forgetReplacement: () => void } => {
  const [replacement, setReplacement] = useState<DraftReplacement>();
  const editorRef = useRef(editor);

  editorRef.current = editor;

  // The content the draft had, or nothing when it took no edit.
  const takeContent = useCallback(
    (content: QuizDraft): QuizDraft | undefined => {
      const { draft, status, apply } = editorRef.current;

      if (draft.status !== "draft" || status === "conflict") return undefined;

      apply((current) => replaceDraftContent(current, content));

      return draft;
    },
    [],
  );

  const replaceContent = useCallback(
    (content: QuizDraft, fileName: string) => {
      const other = takeContent(content);

      if (other) setReplacement({ fileName, other, isUndone: false });
    },
    [takeContent],
  );

  const swapContent = useCallback(() => {
    if (!replacement) return;

    const other = takeContent(replacement.other);

    if (other)
      setReplacement({
        ...replacement,
        other,
        isUndone: !replacement.isUndone,
      });
  }, [replacement, takeContent]);

  const forgetReplacement = useCallback(() => setReplacement(undefined), []);

  return { replacement, replaceContent, swapContent, forgetReplacement };
};
