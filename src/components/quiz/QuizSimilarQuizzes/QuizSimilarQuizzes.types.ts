export interface QuizSimilarQuizzesProps {
  slug: string; // the quiz of the landing page, which is not offered
  isOnLightBand: boolean; // the section before it is white, so this one stands on a light band
  colors: readonly (string | undefined)[]; // the colours of the quiz's orientations, for the band
}
