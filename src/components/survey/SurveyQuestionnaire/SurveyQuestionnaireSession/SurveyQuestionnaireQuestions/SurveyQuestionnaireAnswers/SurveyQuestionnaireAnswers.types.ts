import type { SurveyQuestion } from "@/types/survey";

export interface SurveyQuestionnaireAnswersProps {
  question: SurveyQuestion;
  givenAnswerId?: string; // the answer given while the question stays on screen. Absent = none yet
  onPress: (way: "button" | "keyboard") => void; // an answer was pressed: its acknowledgement starts
  onAnswer: (answerId: string) => void; // the acknowledgement has played
  onSkip: () => void;
  onContinue: (answerId: string) => void; // on from a question that stayed, with the answer given
}
