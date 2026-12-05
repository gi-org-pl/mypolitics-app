import { useLingui } from "@lingui/react/macro";

import type { SurveyDebugRankingProps } from "./SurveyDebugRanking.types";
import { SurveyDebugRankingRow } from "./SurveyDebugRankingRow/SurveyDebugRankingRow";

// Every orientation of the quiz by its value, with the points behind it. A
// long list scrolls inside the panel. A quiz with no orientations has none.
export const SurveyDebugRanking = ({ ranking }: SurveyDebugRankingProps) => {
  const { t } = useLingui();

  if (ranking.length === 0) return null;

  return (
    <ol
      aria-label={t`Ranking orientacji`}
      className="flex max-h-60 flex-col gap-0.5 overflow-y-auto rounded-xl bg-gi-ash p-2"
    >
      {ranking.map((entry) => (
        <SurveyDebugRankingRow key={entry.orientation.id} entry={entry} />
      ))}
    </ol>
  );
};
