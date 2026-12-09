import { QuizFactChip } from "@/components/shared/QuizFactChip/QuizFactChip";

import type { QuizLandingBandFactsProps } from "./QuizLandingBandFacts.types";

// The facts of the quiz as a row of chips on the band, wrapping when they do
// not fit; nothing when there is no fact.
export const QuizLandingBandFacts = ({ facts }: QuizLandingBandFactsProps) =>
  facts.length === 0 ? null : (
    <ul className="flex flex-wrap gap-2">
      {facts.map((fact) => (
        <QuizFactChip key={fact.key} icon={fact.icon} label={fact.label} />
      ))}
    </ul>
  );
