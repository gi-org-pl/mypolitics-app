import { type ReactNode, useState } from "react";
import { MemoryRouter } from "react-router";

import { GlossaryProvider } from "@/components/shared/GlossaryProvider/GlossaryProvider";
import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import type { QuizDraftStore } from "@/types/draft-store";
import type { DraftOperation } from "@/types/editor";
import type { QuizDraft } from "@/types/quiz-draft";
import { EditorDraftContext } from "@/utils/editor/editorDraftContext";
import { useContentReplacement } from "@/utils/editor/useContentReplacement";

// A draft that the operations of an editor's tab really change, without a
// store saving it: for the tabs' tests. `onChange` sees every draft after an
// operation.
export const EditorDraftScene = ({
  draft: initialDraft,
  store = createMemoryDraftStore(),
  onChange,
  children,
}: {
  draft: QuizDraft;
  store?: QuizDraftStore;
  onChange?: (draft: QuizDraft) => void;
  children: ReactNode;
}) => {
  const [draft, setDraft] = useState(initialDraft);
  const apply = (operation: DraftOperation) =>
    setDraft((current) => {
      const next = operation(current);

      onChange?.(next);
      return next;
    });
  const { replacement, replaceContent, swapContent } = useContentReplacement({
    draft,
    status: "saved",
    apply,
  });

  return (
    <MemoryRouter>
      <GlossaryProvider sampleQuizHref="/">
        <EditorDraftContext
          value={{
            draft,
            status: "saved",
            accountStatus: "off",
            retryAccount: () => undefined,
            reviewProblems: [],
            apply,
            replacement,
            replaceContent,
            swapContent,
            saveNow: async () => true,
            reload: async () => true,
            requestReview: async () => true,
            withdraw: async () => true,
            publishNewVersion: async () => ({ ok: false, error: "remote" }),
            store,
          }}
        >
          {children}
        </EditorDraftContext>
      </GlossaryProvider>
    </MemoryRouter>
  );
};
