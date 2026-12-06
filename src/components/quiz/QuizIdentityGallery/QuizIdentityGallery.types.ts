import type { Survey } from "@/types/survey";

export interface QuizIdentityGalleryProps {
  survey: Survey; // a migrated quiz
  slug: string; // seeds the background
  colors: readonly (string | undefined)[]; // the colours of the quiz's orientations, stable between renders
}
