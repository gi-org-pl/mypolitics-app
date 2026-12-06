import { useLingui } from "@lingui/react/macro";

import checkmarkIcon from "@/assets/icons/checkmark-strong.svg";
import crossIcon from "@/assets/icons/x-strong.svg";
import { DifferenceFilter } from "@/types/comparison";
import { toDrawnPerson } from "@/utils/comparison/people/toDrawnPerson";
import { toDrawnTaker } from "@/utils/comparison/people/toDrawnTaker";

import { INSIGHT_TITLES } from "./ComparisonInsights.constants";
import type { ComparisonInsightsProps } from "./ComparisonInsights.types";
import { InsightCard } from "./InsightCard/InsightCard";
import { getComparisonInsights } from "./utils/getComparisonInsights";

// Where the people of a comparison agree and where they differ most: two
// cards, side by side once there is room, a tick beside the title of the
// first and a cross beside the second, each with its orientations and its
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
  const sides =
    comparison.friends.length > 0 ? comparison.friends : [comparison.other];
  const others = sides.map(({ orientation }) => orientation);
  const people = [
    toDrawnTaker(t`Ty`, comparison.taker),
    ...sides.map(toDrawnPerson),
  ];
  const titles =
    INSIGHT_TITLES[comparison.taker ? "them" : "you"][
      others.length > 1 ? "group" : "pair"
    ];

  return (
    <div className="@container w-full min-w-0">
      <div className="grid grid-cols-1 gap-4 @2xl:grid-cols-2">
        <InsightCard
          title={i18n._(titles.agree)}
          markUrl={checkmarkIcon}
          side={agree}
          people={people}
          others={others}
          footer={t`Wszystkie zgodne (${agree.count})`}
          onFooterClick={
            onShowQuestions &&
            (() => onShowQuestions(DifferenceFilter.Agreement))
          }
        />
        <InsightCard
          title={i18n._(titles.differ)}
          markUrl={crossIcon}
          side={differ}
          people={people}
          others={others}
          footer={t`Wszystkie różnice (${differ.count})`}
          onFooterClick={
            onShowQuestions &&
            (() => onShowQuestions(DifferenceFilter.Difference))
          }
        />
      </div>
    </div>
  );
};
