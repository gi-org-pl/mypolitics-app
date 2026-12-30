import { useLingui } from "@lingui/react/macro";

import type { RankedResult } from "@/types/module-scene";
import { useUnansweredNote } from "@/utils/module-scene/answers/useUnansweredNote";
import { useResultWords } from "@/utils/module-scene/ranking/useResultWords";
import type { ResultSource } from "@/utils/module-scene/resultSourceContext";

// What the scene says of the picked result: its place, its percent and what
// it is a part of, and which questions count when they are not all.
export const useRankingWords = (
  result: RankedResult,
  category: string,
  source: ResultSource | null,
): { verdict: string; rule: string } => {
  const { t } = useLingui();
  const { placeText, shareText } = useResultWords(result, source?.isOwn);
  const unansweredNote = useUnansweredNote(source);

  return {
    verdict: placeText,
    rule: [
      shareText,
      category && t`Tu liczą się tylko pytania z kategorii „${category}”.`,
      unansweredNote,
    ]
      .filter(Boolean)
      .join(" "),
  };
};
