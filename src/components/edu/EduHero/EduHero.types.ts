import type { QuizCardEntry } from "@/types/quiz-catalogue";

export interface EduHeroProps {
  quizzes: QuizCardEntry[]; // every educational quiz shown on the page
  scenarioCount: number; // the lesson scenarios of the guide
  isLoading?: boolean; // the quizzes are on their way
}

// One fact of the band: its icon and its text.
export interface EduHeroFact {
  key: string;
  icon: string;
  label: string;
}
