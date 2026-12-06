import { useCallback, useMemo, useState } from "react";

import type { DifferenceFilter } from "@/types/comparison";
import type { ResultAnswer } from "@/types/results";
import type { Survey } from "@/types/survey";
import { toggleItem } from "@/utils/array/toggleItem";
import { getComparedQuestions } from "@/utils/comparison/answers/getComparedQuestions";
import { countByDifferenceFilter } from "@/utils/comparison/difference/countByDifferenceFilter";
import { containsText } from "@/utils/text/containsText";

import type { ComparingState } from "../../../ResultsComparison.types";
import type { ComparisonQuestionsControls } from "../ComparisonQuestions.types";
import { filterComparedQuestions } from "./filterComparedQuestions";
import { toListedQuestions } from "./toListedQuestions";

// What the questions view lists and keeps: the search, which rows are open,
// and the questions that pass the search and the filter, furthest apart
// first, with how many each filter would list. The filter itself belongs to
// the comparison, so the cards can set it.
export const useComparisonQuestions = (
  survey: Pick<Survey, "questions">,
  answers: readonly ResultAnswer[],
  { other, friends }: Pick<ComparingState, "other" | "friends">,
  filter: DifferenceFilter,
): ComparisonQuestionsControls => {
  const [search, setSearch] = useState("");
  const [openIds, setOpenIds] = useState<string[]>([]);
  const questions = useMemo(
    () =>
      toListedQuestions(getComparedQuestions(survey, answers, other), friends),
    [survey, answers, other, friends],
  );
  const counts = useMemo(
    () =>
      countByDifferenceFilter(
        questions
          .filter(({ question }) => containsText(question.text, search))
          .map(({ distance }) => distance),
      ),
    [questions, search],
  );
  const listed = useMemo(
    () => filterComparedQuestions(questions, search, filter),
    [questions, search, filter],
  );
  const toggleQuestion = useCallback(
    (questionId: string) =>
      setOpenIds((current) => toggleItem(current, questionId)),
    [],
  );

  return { search, listed, counts, openIds, setSearch, toggleQuestion };
};
