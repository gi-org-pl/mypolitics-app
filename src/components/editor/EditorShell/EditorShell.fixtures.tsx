import type { ReactNode } from "react";
import { MemoryRouter } from "react-router";

import { GlossaryProvider } from "@/components/shared/GlossaryProvider/GlossaryProvider";
import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import type { DraftStoreError } from "@/types/draft-store";
import type { DraftSaveStatus, EditorDraftValue } from "@/types/editor";
import type { QuizDraft, QuizDraftTab } from "@/types/quiz-draft";
import { EditorDraftContext } from "@/utils/editor/editorDraftContext";

// The open draft as the shell reads it, in any save status, without a real
// autosave behind it: for stories and for tests of a status the provider
// reaches only after a failure.
export const createEditorDraftValue = (
  draft: QuizDraft,
  status: DraftSaveStatus = "saved",
  error?: DraftStoreError,
  account: Partial<
    Pick<EditorDraftValue, "accountStatus" | "reviewProblems">
  > = {},
): EditorDraftValue => ({
  draft,
  status,
  error,
  accountStatus: "off",
  retryAccount: () => undefined,
  reviewProblems: [],
  ...account,
  apply: () => undefined,
  saveNow: async () => true,
  reload: async () => true,
  requestReview: async () => true,
  withdraw: async () => true,
  publishNewVersion: async () => ({ ok: false, error: "remote" }),
  replaceContent: () => undefined,
  swapContent: () => undefined,
  store: createMemoryDraftStore(),
});

// What the shell stands in: an address with the tab, the glossary of the
// root and the draft.
export const EditorShellScene = ({
  value,
  tab = "basics",
  children,
}: {
  value: EditorDraftValue;
  tab?: QuizDraftTab;
  children: ReactNode;
}) => (
  <MemoryRouter initialEntries={[`/editor/${value.draft.id}?tab=${tab}`]}>
    <GlossaryProvider sampleQuizHref="/">
      <EditorDraftContext value={value}>{children}</EditorDraftContext>
    </GlossaryProvider>
  </MemoryRouter>
);

// Sample data: a card with the tab's name stands in for its content.
export const SAMPLE_PANELS: Record<QuizDraftTab, ReactNode> = {
  basics: (
    <p className="rounded-2xl bg-white p-4 text-gi-primary">{"Podstawy"}</p>
  ),
  questions: (
    <p className="rounded-2xl bg-white p-4 text-gi-primary">{"Pytania"}</p>
  ),
  results: (
    <p className="rounded-2xl bg-white p-4 text-gi-primary">{"Wyniki"}</p>
  ),
};
