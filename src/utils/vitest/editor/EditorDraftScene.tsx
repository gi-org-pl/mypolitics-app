import { type ReactNode, useState } from "react";
import { MemoryRouter } from "react-router";

import { GlossaryProvider } from "@/components/shared/GlossaryProvider/GlossaryProvider";
import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import type { QuizDraftStore } from "@/types/draft-store";
import type { QuizDraft } from "@/types/quiz-draft";
import { EditorDraftContext } from "@/utils/editor/editorDraftContext";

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
            apply: (operation) =>
              setDraft((current) => {
                const next = operation(current);

                onChange?.(next);
                return next;
              }),
            saveNow: async () => true,
            reload: async () => undefined,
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
