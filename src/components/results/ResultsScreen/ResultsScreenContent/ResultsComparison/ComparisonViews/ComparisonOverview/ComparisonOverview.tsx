import { useLingui } from "@lingui/react/macro";

import { toDrawnPerson } from "@/utils/comparison/people/toDrawnPerson";
import { toDrawnTaker } from "@/utils/comparison/people/toDrawnTaker";

import type { ComparisonViewProps } from "../../ResultsComparison.types";
import { ClosestResults } from "./ClosestResults/ClosestResults";
import { ComparisonInsights } from "./ComparisonInsights/ComparisonInsights";
import { PairMatrix } from "./PairMatrix/PairMatrix";
import { getClosestPeople } from "./utils/getClosestPeople";
import { toPairRows } from "./utils/toPairRows";

// The overview of a comparison, one module under another: the result each
// person is closest to, for a group the matrix of who agrees with whom - a
// cell opens the comparison of its pair - and the cards of where everyone
// agrees and differs most, whose footers open the questions of their side.
// A quiz with no header has no closest results.
export const ComparisonOverview = ({
  survey,
  result,
  resolved,
  comparison,
  onPairOpen,
  onShowQuestions,
}: ComparisonViewProps) => {
  const { t } = useLingui();
  const { friends } = comparison;
  const people = [
    toDrawnTaker(t`Ty`, comparison.taker),
    ...(friends.length > 0
      ? friends.map(toDrawnPerson)
      : [toDrawnPerson(comparison.other)]),
  ];
  const closest = getClosestPeople(survey, resolved, comparison, people);

  return (
    <div className="flex w-full min-w-0 flex-col gap-4 @[44rem]:gap-6">
      {closest && <ClosestResults people={closest} />}
      {friends.length > 1 && (
        <PairMatrix
          people={people}
          rows={toPairRows(survey, result.answers, friends)}
          onPairOpen={onPairOpen}
        />
      )}
      <ComparisonInsights
        survey={survey}
        result={result}
        resolved={resolved}
        comparison={comparison}
        onShowQuestions={onShowQuestions}
      />
    </div>
  );
};
