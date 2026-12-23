import type { RefObject } from "react";

import type {
  QuizBackgroundMode,
  QuizBackgroundRect,
} from "@/types/quiz-background";

export interface QuizBackgroundProps {
  slug: string; // the quiz: picks the style and seeds the picture
  colors: readonly (string | undefined)[]; // the colours of the quiz's orientations, in the quiz's order; keep the array stable between renders
  mode: QuizBackgroundMode; // dark under white text, light under dark text
  textRef?: RefObject<HTMLElement | null>; // the text of the band: the picture stays calm around it
  intensity?: number; // 0 to 1, 1 by default (the landing page): how strongly the shapes stand out from the base
  frame?: QuizBackgroundFrame; // the size the picture is drawn for, where it is known; absent = the place is measured. Keep the object stable between renders
}

// The size of the band and the zone of its text, as measured.
export interface QuizBackgroundFrame {
  width: number;
  height: number;
  safe?: QuizBackgroundRect;
}
