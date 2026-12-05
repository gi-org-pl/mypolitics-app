import { Trans, useLingui } from "@lingui/react/macro";

import { formatPoints } from "@/utils/survey/debug/formatPoints";
import { formatScoreValue } from "@/utils/survey/debug/formatScoreValue";

import type { SurveyDebugRankingProps } from "./SurveyDebugRanking.types";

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
      {ranking.map(({ orientation, points, maximum, value }) => (
        <li key={orientation.id} className="flex items-baseline gap-2">
          <span className="min-w-0 flex-1 wrap-break-word">
            {orientation.name ?? orientation.id}
          </span>
          <span className="shrink-0 tabular-nums">
            {formatScoreValue(value)}{" "}
            <span className="text-gi-gray">
              <Trans>({formatPoints(points, maximum)} pkt)</Trans>
            </span>
          </span>
        </li>
      ))}
    </ol>
  );
};
