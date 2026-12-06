import type { QuizDraftTab } from "@/types/quiz-draft";

export interface PreviewHeaderProps {
  title?: string; // the quiz title in the default language
  draftId: string;
  tab: QuizDraftTab; // where "Wróć do edycji" goes
  onRestart: () => void;
}
