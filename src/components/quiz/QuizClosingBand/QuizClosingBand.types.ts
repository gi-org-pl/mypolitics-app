export interface QuizClosingBandProps {
  slug: string; // seeds the background and names the questionnaire
  colors: readonly (string | undefined)[]; // the colours of the quiz's orientations, stable between renders
}
