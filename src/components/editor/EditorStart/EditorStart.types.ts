import type { ApiReadResult } from "@/services/draft-store/utils/api-import/readSurveyFromApi";
import type { QuizDraftStore } from "@/types/draft-store";
import type { DraftCopyPart, DraftList, QuizDraft } from "@/types/quiz-draft";

export type StartMode = "blank" | "ai" | "copy" | "file";

export interface EditorStartProps {
  store: QuizDraftStore;
  onCreated: (draftId: string) => void; // the new draft is stored; open it
  readProject?: (projectId: string) => Promise<ApiReadResult>; // the public quizzes' reader; the API's by default
}

// A quiz "Z innego quizu" can start from: the sample quiz, a draft of this
// browser, or a public quiz of the app.
export interface StartSource {
  key: string; // unique in the list
  kind: "sample" | "draft" | "quiz";
  ref: string; // the draft id, or the project id of a public quiz
  title: string;
  counts?: { questions: number; orientations: number; axes?: number };
}

export type SourceDraftState =
  | { status: "idle" | "loading" | "failed" }
  | { status: "ready"; draft: QuizDraft };

// What a new draft gets, as the summary beside the form lists it.
export type DraftPartCounts = Record<DraftList, number> & { language: string };

export interface StartCopyChoice {
  parts: ReadonlySet<DraftCopyPart>;
  questionIds: readonly string[]; // the questions picked; all of the source by default
}
