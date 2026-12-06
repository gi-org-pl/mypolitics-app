import type { QuizDraftStore } from "@/types/draft-store";

export interface EditorDraftPageProps {
  draftId: string;
  store: QuizDraftStore; // the browser's store now, the API's later
}
