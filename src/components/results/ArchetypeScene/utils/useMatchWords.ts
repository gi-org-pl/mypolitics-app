import { useLingui } from "@lingui/react/macro";

import {
  DEFAULT_LOW_MATCH,
  MATCH_FROM,
  NAMED_MATCH_FROM,
  PARTIAL_MATCH_FROM,
  WEAK_MATCH_FROM,
} from "@/constants/results";
import type { RankedResult } from "@/types/module-scene";
import type { ResultModuleLowMatch } from "@/types/results";
import { useUnansweredNote } from "@/utils/module-scene/answers/useUnansweredNote";
import { useResultWords } from "@/utils/module-scene/ranking/useResultWords";
import type { ResultSource } from "@/utils/module-scene/resultSourceContext";
import { getMatchBand } from "@/utils/results/getMatchBand";
import { isNamedMatch } from "@/utils/results/isNamedMatch";

// What the scene says of the picked character: its place, its percent, and
// which match the percent makes. A closest one that the module does not name
// is no match, and the rule says who is the closest.
export const useMatchWords = (
  result: RankedResult,
  lowMatch: ResultModuleLowMatch = DEFAULT_LOW_MATCH,
  source: ResultSource | null,
): { verdict: string; rule: string } => {
  const { t } = useLingui();
  const { placeText, shareText } = useResultWords(result, source?.isOwn);
  const unansweredNote = useUnansweredNote(source);
  const { name } = result;
  const isNamed = isNamedMatch(result.value, lowMatch);
  const percent = Math.round(result.value);
  const namedFrom = NAMED_MATCH_FROM[lowMatch];
  const bandText = {
    none: isNamed
      ? t`Od ${WEAK_MATCH_FROM}% dopasowanie jest słabe.`
      : t`Dopasowanie zaczyna się od ${namedFrom}%.`,
    partial: t`Od ${PARTIAL_MATCH_FROM}% dopasowanie jest częściowe.`,
    match: t`Od ${MATCH_FROM}% dopasowanie jest pełne.`,
  }[getMatchBand(result.value)];

  return {
    verdict: isNamed ? placeText : t`Brak dopasowania`,
    rule: [
      isNamed
        ? shareText
        : t`Najbliżej: ${name}, ${percent}% możliwych punktów.`,
      bandText,
      unansweredNote,
    ]
      .filter(Boolean)
      .join(" "),
  };
};
