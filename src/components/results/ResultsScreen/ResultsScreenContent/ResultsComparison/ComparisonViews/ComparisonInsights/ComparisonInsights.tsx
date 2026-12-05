import { useLingui } from "@lingui/react/macro";

import { DifferenceFilter } from "@/types/comparison";
import { toDrawnPerson } from "@/utils/comparison/people/toDrawnPerson";
import { toDrawnTaker } from "@/utils/comparison/people/toDrawnTaker";

import { INSIGHT_TITLES } from "./ComparisonInsights.constants";
import type { ComparisonInsightsProps } from "./ComparisonInsights.types";
import { InsightCard } from "./InsightCard/InsightCard";
import { getComparisonInsights } from "./utils/getComparisonInsights";

// Where the people of a comparison agree and where they differ most: two
// cards, side by side once there is room, each with its orientations and its
// questions, and a footer that opens every question of its side. A group
// gets the wording of a group; people the viewer is not one of - a link
// opened by someone who is not in it - are spoken of, not to.
export const ComparisonInsights = ({
  survey,
  result,
  comparison,
  onShowQuestions,
}: ComparisonInsightsProps) => {
  const { i18n, t } = useLingui();
  const { agree, differ } = getComparisonInsights(survey, result, comparison);
  const others =
    comparison.friends.length > 0
      ? comparison.friends.map(toDrawnPerson)
      : [toDrawnPerson(comparison.other)];
  const people = [toDrawnTaker(t`Ty`, comparison.taker), ...others];
  const isGroup = others.length > 1;
  const titles =
    INSIGHT_TITLES[comparison.taker ? "them" : "you"][
      isGroup ? "group" : "pair"
    ];

  return (
    <div className="@container w-full min-w-0">
      <div className="grid grid-cols-1 gap-4 @2xl:grid-cols-2">
        <InsightCard
          title={i18n._(titles.agree)}
          side={agree}
          people={people}
          footer={t`Wszystkie zgodne (${agree.count})`}
          onFooterClick={() => onShowQuestions(DifferenceFilter.Agreement)}
        />
        <InsightCard
          title={i18n._(titles.differ)}
          side={differ}
          people={people}
          footer={t`Wszystkie różnice (${differ.count})`}
          onFooterClick={() => onShowQuestions(DifferenceFilter.Difference)}
        />
      </div>
    </div>
  );
};
