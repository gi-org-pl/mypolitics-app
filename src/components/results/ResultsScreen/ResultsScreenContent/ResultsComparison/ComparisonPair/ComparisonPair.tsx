import { useLingui } from "@lingui/react/macro";

import { toDrawnPerson } from "@/utils/comparison/people/toDrawnPerson";

import { ComparisonSummary } from "../ComparisonSummary/ComparisonSummary";
import { ComparisonViews } from "../ComparisonViews/ComparisonViews";
import type { ComparisonPairProps } from "./ComparisonPair.types";

// A pair of a group, opened from a cell of its matrix: the two compared on
// their own, as the taker and one friend are - the summary of the two with
// their split of the questions, and the same views - with the result of the
// first of them laid out. The pair is looked at, not changed: nobody is
// added, renamed or removed here, and no link is saved; the one action goes
// back to the group.
export const ComparisonPair = ({
  pair,
  onBack,
  onViewChange,
  onShowQuestions,
  onQuestionFilterChange,
}: ComparisonPairProps) => {
  const { t } = useLingui();
  const { comparison, context } = pair;

  return (
    <>
      <ComparisonSummary
        mode={comparison.other.mode}
        others={[toDrawnPerson(comparison.other)]}
        taker={comparison.taker}
        score={comparison.score}
        counts={comparison.counts}
        endLabel={t`Wróć do grupy`}
        onEnd={onBack}
      />
      <ComparisonViews
        {...context}
        comparison={comparison}
        onViewChange={onViewChange}
        onShowQuestions={onShowQuestions}
        onQuestionFilterChange={onQuestionFilterChange}
      />
    </>
  );
};
