export interface MyQuizDeleteDescriptionProps {
  questionCount: number;
  orientationCount: number; // the quiz's results
  hasAccountCopy?: boolean; // deleted with the draft
  isInReview?: boolean; // that copy waits for review
}
