import type { ComparedQuestion, FriendSide } from "@/types/comparison";
import { getChosenAnswer } from "@/utils/comparison/answers/getChosenAnswer";
import { getAnswerDistance } from "@/utils/comparison/difference/getAnswerDistance";

import type { ListedQuestion } from "../ComparisonQuestions.types";

// The questions of a comparison as the list shows them: how far apart the
// taker and the other side are on each, and everyone's answers - for a group
// the taker and every friend, otherwise the taker and the other side.
export const toListedQuestions = (
  compared: readonly ComparedQuestion[],
  friends: readonly FriendSide[],
): ListedQuestion[] =>
  compared.map((item) => {
    const { question, answer, otherAnswers } = item;
    const taker = answer ? [answer] : [];
    const others =
      friends.length > 1
        ? friends.map(({ result }) => {
            const chosen = getChosenAnswer(question, result.answers);

            return chosen ? [chosen] : [];
          })
        : [otherAnswers];

    return {
      ...item,
      distance: getAnswerDistance(question, answer, otherAnswers),
      answers: [taker, ...others],
    };
  });
