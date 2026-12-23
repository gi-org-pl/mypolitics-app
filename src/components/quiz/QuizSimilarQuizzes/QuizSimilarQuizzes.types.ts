export interface QuizSimilarQuizzesProps {
  slug: string; // the quiz of the landing page, by its slug or its identifier, which is not offered
  colors: readonly (string | undefined)[]; // the colours of the quiz's orientations, for the band
}
