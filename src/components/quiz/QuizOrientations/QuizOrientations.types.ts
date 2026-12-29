import type { Orientation } from "@/types/orientation";
import type { Survey } from "@/types/survey";

export interface QuizOrientationsProps {
  survey: Survey; // a migrated quiz
  slug: string; // seeds the background
  colors: readonly (string | undefined)[]; // the colours of the quiz's orientations, stable between renders
}

// Orientations a result shows together, under one name.
export interface QuizOrientationGroup {
  label: string;
  orientations: Orientation[];
}
