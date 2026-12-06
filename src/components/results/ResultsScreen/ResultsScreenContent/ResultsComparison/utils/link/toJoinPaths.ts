import { PATHS } from "@/constants/paths";
import { encodeComparisonLink } from "@/utils/comparison/link/encodeComparisonLink";
import { toJoinedLink } from "@/utils/comparison/link/toJoinedLink";

import type { ComparisonJoin } from "../../ResultsComparison.types";

// Where someone goes to join the comparison of `ids`: their own result,
// when this browser knows one of the quiz, compared with everyone of it;
// and the questionnaire of the quiz, when the app has an address for it, to
// come back with a result. Nothing when neither is there.
export const toJoinPaths = (
  ids: readonly string[],
  ownId?: string,
  quizSlug?: string,
): ComparisonJoin | undefined => {
  const ownLink = ownId ? toJoinedLink(ownId, ids) : undefined;
  const link = encodeComparisonLink(ids);
  const join: ComparisonJoin = {
    ...(ownId && ownLink && { ownPath: PATHS.result(ownId, ownLink) }),
    ...(quizSlug && link && { quizPath: PATHS.survey(quizSlug, link) }),
  };

  return join.ownPath || join.quizPath ? join : undefined;
};
