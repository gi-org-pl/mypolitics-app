import type { DifferenceFilter } from "@/types/comparison";
import { matchesDifferenceFilter } from "@/utils/comparison/difference/matchesDifferenceFilter";
import { sortByDistance } from "@/utils/comparison/difference/sortByDistance";
import { containsText } from "@/utils/text/containsText";

import type { ListedQuestion } from "../ComparisonQuestions.types";

// The questions the list shows: those whose text contains the search,
// ignoring letter case, and that the filter lists - furthest apart first,
// questions that cannot be compared last.
export const filterComparedQuestions = (
  questions: readonly ListedQuestion[],
  search: string,
  filter: DifferenceFilter,
): ListedQuestion[] =>
  sortByDistance(
    questions.filter(
      ({ question, distance }) =>
        containsText(question.text, search) &&
        matchesDifferenceFilter(distance, filter),
    ),
  );
