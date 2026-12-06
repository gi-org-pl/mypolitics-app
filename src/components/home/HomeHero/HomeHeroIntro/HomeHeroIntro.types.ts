import type { Ref } from "react";

import type { QuizCatalogueFact } from "@/types/quiz-catalogue";

export interface HomeHeroIntroProps {
  ref?: Ref<HTMLDivElement>; // the text of the hero: its picture stays calm around it
  name: string; // the quiz's name: the accessible name of the logo, which is the page's heading
  slug: string; // the quiz the start opens
  facts: readonly QuizCatalogueFact[];
}
