import type { QuizCardLayout } from "@/components/shared/QuizCard/QuizCard.types";
import { QUIZ_GRID_LAYOUT_CLASS_NAMES } from "@/constants/quiz-card";

// Both cards of an item before hydration, each shown only at the widths it
// is for. `display: none` keeps
// the other one away from screen readers and from the keyboard. Each is
// marked `data-prehydration`, so a test can wait for the app to take over.
export const PREHYDRATION_LAYOUTS: readonly {
  layout: QuizCardLayout;
  className: string;
}[] = [
  { layout: "row", className: QUIZ_GRID_LAYOUT_CLASS_NAMES.row },
  { layout: "tile", className: QUIZ_GRID_LAYOUT_CLASS_NAMES.tile },
];
