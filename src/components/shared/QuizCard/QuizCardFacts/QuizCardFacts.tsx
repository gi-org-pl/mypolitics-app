import { QuizFactChip } from "@/components/shared/QuizFactChip/QuizFactChip";
import type { QuizCardFactsProps } from "./QuizCardFacts.types";
import { QuizCardRowFact } from "./QuizCardRowFact/QuizCardRowFact";

// The facts of the quiz: chips pinned to the bottom of the text on a tile
// (white) and on a featured card (in the brand's colour), so that the chips
// of a row of cards stand on one line whatever their titles; small icons and
// numbers on a phone row. Nothing when there is no fact.
export const QuizCardFacts = ({ id, facts, layout }: QuizCardFactsProps) => {
  if (facts.length === 0) return null;

  return layout === "row" ? (
    <ul id={id} className="flex flex-wrap gap-x-3 gap-y-1">
      {facts.map((fact) => (
        <QuizCardRowFact key={fact.key} fact={fact} />
      ))}
    </ul>
  ) : (
    <ul id={id} className="mt-auto flex flex-wrap gap-2">
      {facts.map((fact) => (
        <QuizFactChip
          key={fact.key}
          icon={fact.icon}
          label={fact.label}
          accessibleLabel={fact.accessibleLabel}
          tone={layout === "featured" ? "light" : "dark"}
        />
      ))}
    </ul>
  );
};
