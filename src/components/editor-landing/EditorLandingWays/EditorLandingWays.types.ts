import type { MouseEvent } from "react";

import type { LandingQuiz } from "@/utils/editor-landing/getLandingQuizzes";

// The two ways to start that the section shows, of the editor's start modes.
export type BuildWay = "ai" | "blank";

export interface EditorLandingWaysProps {
  quiz: LandingQuiz; // the page's lead example, built in the section
  onStart: (event: MouseEvent<HTMLAnchorElement>) => void;
}
