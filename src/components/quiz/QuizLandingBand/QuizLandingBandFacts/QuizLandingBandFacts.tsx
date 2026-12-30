import { QuizFactChip } from "@/components/shared/QuizFactChip/QuizFactChip";

import { QUIZ_BAND_FACTS_CLASS_NAME } from "@/constants/quiz-landing-layout";

import type { QuizLandingBandFactsProps } from "./QuizLandingBandFacts.types";

// The facts of the quiz as a row of chips on the band, wrapping when they do
// not fit; nothing when there is no fact.
export const QuizLandingBandFacts = ({ facts }: QuizLandingBandFactsProps) =>
  facts.length === 0 ? null : (
    <ul className={QUIZ_BAND_FACTS_CLASS_NAME}>
      {facts.map((fact) => (
        <QuizFactChip key={fact.key} icon={fact.icon} label={fact.label} />
      ))}
    </ul>
  );
