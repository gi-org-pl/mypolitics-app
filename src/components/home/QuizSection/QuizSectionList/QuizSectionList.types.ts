import type { TabPanelIdentity } from "@/types/common";
import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

export interface QuizSectionListProps {
  panel: TabPanelIdentity;
  quizzes: QuizCatalogueEntry[];
}
