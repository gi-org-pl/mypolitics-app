import type { HomeFirstQuestionData } from "@/types/home";
import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

export interface HomeFirstQuestionProps {
  quiz: QuizCatalogueEntry; // the quiz the question is the first of: its name, number of questions, colours and address
  question: HomeFirstQuestionData;
}
