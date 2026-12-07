import type { CSSProperties } from "react";

import type { OrientationRowShift } from "@/types/orientation-row";
import type { QuizCatalogueOrientation } from "@/types/quiz-catalogue";

// row: the 64 px picture of a quiz's row in a list. small: a 44 px picture
// among the other quizzes of the tile of all quizzes.
export type QuizThumbnailSize = "row" | "small";

export interface QuizThumbnailProps {
  slug: string;
  name: string;
  colors: readonly string[];
  orientations: readonly QuizCatalogueOrientation[];
  shift?: OrientationRowShift; // where the orientations stand; at rest on the first one when left out
  size?: QuizThumbnailSize;
  style?: CSSProperties; // the name of the picture while it grows into the band of the quiz's landing page
}
