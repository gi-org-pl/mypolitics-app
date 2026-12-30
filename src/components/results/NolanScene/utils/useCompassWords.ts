import { useLingui } from "@lingui/react/macro";

import type { ResolvedCategoryArrow } from "@/types/results";
import { useArrowMoves } from "@/utils/compass/contributions/useArrowMoves";
import { useUnansweredNote } from "@/utils/module-scene/answers/useUnansweredNote";
import type { ResultSource } from "@/utils/module-scene/resultSourceContext";

import { getStrongestArrow } from "./getStrongestArrow";

interface CompassWordsInput {
  place: string; // the name of the place on the map, or empty
  arrows: readonly ResolvedCategoryArrow[];
  category?: ResolvedCategoryArrow; // the picked one
  source: ResultSource | null;
}

// What the scene says: of the whole result its place, how the point got there
// and what moved it furthest; of one category how it moved the point.
export const useCompassWords = ({
  place,
  arrows,
  category,
  source,
}: CompassWordsInput): { verdict: string; rule: string } => {
  const { t } = useLingui();
  const toMoves = useArrowMoves();
  const unansweredNote = useUnansweredNote(source);
  const strongest = getStrongestArrow(arrows)?.categoryName;

  if (category) {
    const moves = toMoves(category);

    return {
      verdict: category.categoryName,
      rule:
        category.kind === "arrow"
          ? t`Pytania z tej kategorii przesunęły punkt ${moves}.`
          : t`Pytania z tej kategorii prawie nie przesunęły punktu.`,
    };
  }

  return {
    verdict: place || t`Miejsce na kompasie`,
    rule: [
      source?.isOwn
        ? t`Punkt startuje w środku mapy, a Twoje odpowiedzi go przesuwają.`
        : t`Punkt startuje w środku mapy, a odpowiedzi go przesuwają.`,
      strongest && t`Najdalej: ${strongest}.`,
      unansweredNote,
    ]
      .filter(Boolean)
      .join(" "),
  };
};
