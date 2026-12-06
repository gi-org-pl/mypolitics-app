import { Trans } from "@lingui/react/macro";

import { formatPoints } from "@/utils/survey/debug/formatPoints";
import { formatScoreValue } from "@/utils/survey/debug/formatScoreValue";

import type { SurveyDebugRankingRowProps } from "./SurveyDebugRankingRow.types";

// One orientation of the ranking: its name, wrapped when long, and its value
// with the points behind it.
export const SurveyDebugRankingRow = ({
  entry: { orientation, points, maximum, value },
}: SurveyDebugRankingRowProps) => {
  const score = formatPoints(points, maximum);

  return (
    <li className="flex items-baseline gap-2">
      <span className="min-w-0 flex-1 wrap-break-word">
        {orientation.name ?? orientation.id}
      </span>
      <span className="shrink-0 tabular-nums">
        {formatScoreValue(value)}{" "}
        <span className="text-gi-gray">
          <Trans>({score} pkt)</Trans>
        </span>
      </span>
    </li>
  );
};
