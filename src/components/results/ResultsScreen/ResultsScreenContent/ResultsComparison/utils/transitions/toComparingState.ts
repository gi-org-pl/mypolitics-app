import { ComparisonMode, type OtherSide } from "@/types/comparison";
import { getAgreementScore } from "@/utils/comparison/agreement/getAgreementScore";
import { getComparisonCounts } from "@/utils/comparison/agreement/getComparisonCounts";
import { getComparedQuestions } from "@/utils/comparison/answers/getComparedQuestions";
import { getOrientationMatch } from "@/utils/comparison/orientation/getOrientationMatch";
import { getOrientationResult } from "@/utils/comparison/orientation/getOrientationResult";
import { resolveModules } from "@/utils/result-modules/resolveModules";

import { COMPARISON_VIEWS } from "../../ResultsComparison.constants";
import {
  type ComparingState,
  type ComparisonContext,
  ComparisonStatus,
} from "../../ResultsComparison.types";

// A comparison that starts: the other side, how much the two agree and what
// that is counted from, and what the comparison can show, with its first view
// shown. With a friend the score is the share of questions the two agree on;
// with an orientation it is how close the taker's result is to it, the number
// the result's ranking gives it, so one orientation never has two numbers.
//
// The result of a friend is resolved as the result of the taker is, against
// the leader of the taker: a list tied to the leader then has the rows the
// taker sees, each with the value of the friend. An orientation has no result
// of its own: one that answered at least 80% of the quiz is given the result
// its answers place it at, and is laid over the modules like a friend; below
// that nothing is resolved, and it is compared question by question only.
//
// A result that is not the viewer's is its person's: nobody is "you".
export const toComparingState = (
  other: OtherSide,
  { survey, result, resolved, pagePerson }: ComparisonContext,
): ComparingState => {
  const otherResult =
    other.mode === ComparisonMode.Friend
      ? other.result
      : getOrientationResult(survey, other.orientation.id);
  const views = otherResult
    ? COMPARISON_VIEWS[ComparisonMode.Friend]
    : COMPARISON_VIEWS[other.mode];

  return {
    status: ComparisonStatus.Comparing,
    other,
    score:
      other.mode === ComparisonMode.Orientation
        ? getOrientationMatch(result.scores, other.orientation.id)
        : getAgreementScore(survey, result.answers, other),
    counts: getComparisonCounts(
      getComparedQuestions(survey, result.answers, other),
    ),
    modules: otherResult
      ? resolveModules({ survey, result: otherResult, leader: resolved.leader })
      : undefined,
    views,
    view: views[0],
    friends: other.mode === ComparisonMode.Friend ? [other] : [],
    ...(pagePerson && { taker: pagePerson }),
  };
};
