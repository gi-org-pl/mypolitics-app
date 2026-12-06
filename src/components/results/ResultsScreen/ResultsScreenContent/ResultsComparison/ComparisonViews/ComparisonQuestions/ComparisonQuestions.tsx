import { useLingui } from "@lingui/react/macro";

import { SearchField } from "@/components/results/SearchField/SearchField";
import { DifferenceFilter } from "@/types/comparison";
import { toDrawnPerson } from "@/utils/comparison/people/toDrawnPerson";
import { toDrawnTaker } from "@/utils/comparison/people/toDrawnTaker";

import type { ComparisonViewProps } from "../../ResultsComparison.types";
import { QuestionFilter } from "./QuestionFilter/QuestionFilter";
import { QuestionList } from "./QuestionList/QuestionList";
import { useComparisonQuestions } from "./utils/useComparisonQuestions";

// The questions view of a comparison: the questions of the quiz, furthest
// apart first, each with everyone's answers drawn under it. Over the list
// stand a search field, which narrows it by the text of a question, and the
// pills "Różnice / Zgodne / Wszystkie" with their counts; the pill chosen is
// the comparison's, so the cards of where people agree and differ can set it.
//
// It is the view of every kind of comparison. A friend has the answer they
// chose; an orientation has every answer of the question that lists it; a
// group has the answer of each friend. What is listed, and which rows are
// open, is the state of one hook.
//
// The view is a container: the field and the pills stand in one row once
// both fit, whatever stands around the view.
export const ComparisonQuestions = ({
  survey,
  result,
  comparison,
  onQuestionFilterChange,
}: ComparisonViewProps) => {
  const { t } = useLingui();
  const filter = comparison.questionFilter ?? DifferenceFilter.All;
  const { search, listed, counts, openIds, setSearch, toggleQuestion } =
    useComparisonQuestions(survey, result.answers, comparison, filter);
  const others =
    comparison.friends.length > 1
      ? comparison.friends.map(toDrawnPerson)
      : [toDrawnPerson(comparison.other)];

  return (
    <div className="@container w-full min-w-0">
      <div className="flex min-w-0 flex-col gap-6">
        <div className="flex min-w-0 flex-col gap-3 @lg:flex-row @lg:items-center @lg:gap-6">
          <div className="min-w-0 @lg:grow">
            <SearchField
              label={t`Szukaj`}
              value={search}
              onChange={setSearch}
            />
          </div>
          {onQuestionFilterChange && (
            <QuestionFilter
              filter={filter}
              counts={counts}
              onChange={onQuestionFilterChange}
            />
          )}
        </div>
        <QuestionList
          questions={listed}
          other={comparison.other.orientation}
          openIds={openIds}
          onToggle={toggleQuestion}
          people={[toDrawnTaker(t`Ty`, comparison.taker), ...others]}
        />
      </div>
    </div>
  );
};
