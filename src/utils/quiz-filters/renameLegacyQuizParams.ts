import { QUERY_PARAMS } from "@/constants/query-params";
import { QUIZ_FILTER_PARAMS } from "@/constants/quiz-filters";
import type { QuizTag } from "@/types/quiz-tags";
import { renameLegacyParams } from "@/utils/query-params/renameLegacyParams";

import { getLegacyFinderFilter } from "./getLegacyFinderFilter";

const ELECTIONS: QuizTag = "elections";

// The query of a quiz list with what earlier versions kept in it written as
// the filters of today, or nothing when it holds nothing of theirs: the
// former keys under their current names, the tab of the electoral quizzes as
// their topic, and the answers of the quiz finder as one filter. The other
// tabs have no filter that stands for them, so they are dropped and the list
// is whole. A filter already in the address wins.
export const renameLegacyQuizParams = (
  params: URLSearchParams,
): URLSearchParams | undefined => {
  const renamed = renameLegacyParams(params);
  const current = new URLSearchParams(renamed ?? params);
  const category = current.get(QUERY_PARAMS.quizCategory);
  const finder = current.get(QUERY_PARAMS.quizFinder);

  if (category === null && finder === null) return renamed;

  current.delete(QUERY_PARAMS.quizCategory);
  current.delete(QUERY_PARAMS.quizFinder);

  if (category === "electoral" && !current.has(QUIZ_FILTER_PARAMS.tags))
    current.set(QUIZ_FILTER_PARAMS.tags, ELECTIONS);

  const answer = getLegacyFinderFilter(finder ?? "");
  const isNarrowed = [
    QUIZ_FILTER_PARAMS.tags,
    QUIZ_FILTER_PARAMS.resultKinds,
    QUIZ_FILTER_PARAMS.lengths,
  ].some((name) => current.has(name));

  if (answer && !isNarrowed) current.set(answer.name, answer.value);

  return current;
};
