export interface SurveyQuestionProps {
  question: string;
  explanation?: string;
  isExplanationOpen?: boolean; // it is unfolded when it appears; the taker folds it. Absent = folded
}
