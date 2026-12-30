import { PATHS } from "@/constants/paths";
import type { LinkedPerson } from "@/types/comparison";
import { toComparisonParams } from "@/utils/comparison/link/toComparisonParams";
import { toJoinedLink } from "@/utils/comparison/link/toJoinedLink";

import type { ComparisonJoin } from "../../ResultsComparison.types";

// Where someone goes to join the comparison of `people`: their own result,
// when this browser knows one of the quiz, compared with everyone of it;
// and the questionnaire of the quiz, when the app has an address for it, to
// come back with a result. The names of the people go along. Nothing when
// neither is there, and when there is nobody to join: a comparison with an
// orientation.
export const toJoinPaths = (
  people: readonly LinkedPerson[],
  ownId?: string,
  quizSlug?: string,
): ComparisonJoin | undefined => {
  if (people.length === 0) return undefined;

  const ownLink = ownId ? toJoinedLink(ownId, people) : undefined;
  const link = toComparisonParams(people);
  const join: ComparisonJoin = {
    ...(ownId && ownLink && { ownPath: PATHS.result(ownId, ownLink) }),
    ...(quizSlug && link && { quizPath: PATHS.survey(quizSlug, link) }),
  };

  return join.ownPath || join.quizPath ? join : undefined;
};
