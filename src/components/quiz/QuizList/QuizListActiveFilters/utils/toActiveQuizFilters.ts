import {
  QUIZ_LENGTH_OPTIONS,
  QUIZ_RESULT_KIND_OPTIONS,
  type QuizFilterOption,
} from "@/constants/quiz-filters";
import { QUIZ_TAG_OPTIONS } from "@/constants/quiz-tags";
import type { QuizFilters } from "@/types/quiz-filters";

import { ACTIVE_FILTER_GROUP_LABELS } from "../QuizListActiveFilters.constants";
import type { ActiveQuizFilter } from "../QuizListActiveFilters.types";

// The chosen options of the filters in the order the filters draw them -
// the result kinds, the tags, then the lengths - each with the change that
// takes it back. The search, the tab and the order have controls of their
// own and get no chip.
export const toActiveQuizFilters = ({
  resultKinds,
  tags,
  lengths,
}: QuizFilters): ActiveQuizFilter[] => {
  const chosen = <Value extends string>(
    options: QuizFilterOption<Value>[],
    values: readonly Value[],
  ) => options.filter((option) => values.includes(option.value));

  return [
    ...chosen(QUIZ_RESULT_KIND_OPTIONS, resultKinds).map(
      ({ value, label }): ActiveQuizFilter => ({
        key: `resultKinds:${value}`,
        group: ACTIVE_FILTER_GROUP_LABELS.resultKinds,
        option: label,
        removal: { resultKinds: resultKinds.filter((kind) => kind !== value) },
      }),
    ),
    ...chosen(QUIZ_TAG_OPTIONS, tags).map(
      ({ value, label }): ActiveQuizFilter => ({
        key: `tags:${value}`,
        group: ACTIVE_FILTER_GROUP_LABELS.tags,
        option: label,
        removal: { tags: tags.filter((tag) => tag !== value) },
      }),
    ),
    ...chosen(QUIZ_LENGTH_OPTIONS, lengths).map(
      ({ value, label }): ActiveQuizFilter => ({
        key: `lengths:${value}`,
        group: ACTIVE_FILTER_GROUP_LABELS.lengths,
        option: label,
        removal: { lengths: lengths.filter((length) => length !== value) },
      }),
    ),
  ];
};
