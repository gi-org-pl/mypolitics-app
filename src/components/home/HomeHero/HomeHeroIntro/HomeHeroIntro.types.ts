import type { Ref } from "react";

import type { QuizCatalogueFact } from "@/types/quiz-catalogue";

export interface HomeHeroIntroProps {
  ref?: Ref<HTMLDivElement>; // the text of the hero: its picture stays calm around it
  name: string; // the quiz's name: the page's heading, or the accessible name of the logo that is
  slug: string; // the quiz the start opens
  description?: string; // what a quiz other than the identity quiz says of itself
  logoUrl?: string; // its logo, in place of its name
  facts: readonly QuizCatalogueFact[];
}
