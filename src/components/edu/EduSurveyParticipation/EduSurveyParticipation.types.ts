import type {
  QuizCardEntry,
  QuizCatalogueStatus,
} from "@/types/quiz-catalogue";

export interface EduSurveyParticipationProps {
  quiz?: QuizCardEntry; // absent until it is read, and when the lists do not have it
  status: QuizCatalogueStatus; // of the list the quiz is read from
  onRetry: () => void;
}
