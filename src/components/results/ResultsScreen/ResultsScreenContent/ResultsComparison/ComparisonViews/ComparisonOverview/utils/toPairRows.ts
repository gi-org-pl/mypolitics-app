import type { FriendSide, PairMatrixCell } from "@/types/comparison";
import type { ResultAnswer } from "@/types/results";
import type { Survey } from "@/types/survey";
import { getPairAgreements } from "@/utils/comparison/agreement/getPairAgreements";
import { getPairMatrix } from "@/utils/comparison/agreement/getPairMatrix";

// The matrix of pairs of a group: the taker first, then the friends in the
// order they were added.
export const toPairRows = (
  survey: Pick<Survey, "questions">,
  takerAnswers: readonly ResultAnswer[],
  friends: readonly FriendSide[],
): PairMatrixCell[][] =>
  getPairMatrix(
    getPairAgreements(survey, [
      takerAnswers,
      ...friends.map(({ result }) => result.answers),
    ]),
    friends.length + 1,
  );
