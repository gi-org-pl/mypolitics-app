import {
  Agreement,
  type ComparedQuestion,
  type FriendSide,
} from "@/types/comparison";
import { getChosenAnswer } from "@/utils/comparison/answers/getChosenAnswer";
import { getAnswerDistance } from "@/utils/comparison/difference/getAnswerDistance";
import { getGroupSplit } from "@/utils/comparison/difference/getGroupSplit";

import type { ListedQuestion } from "../ComparisonQuestions.types";

// The questions of a comparison as the list shows them: how far apart its
// people are on each, and everyone's answers. For two sides that is the taker
// and the other side. For a group it is the taker and every friend: they
// agree on a question when all of them chose the same answer, and one that
// somebody did not answer cannot be compared, as on the cards of where the
// group agrees and differs.
export const toListedQuestions = (
  compared: readonly ComparedQuestion[],
  friends: readonly FriendSide[],
): ListedQuestion[] =>
  compared.map((item) => {
    const { question, answer, otherAnswers } = item;

    if (friends.length < 2) {
      return {
        ...item,
        distance: getAnswerDistance(question, answer, otherAnswers),
        answers: [answer ? [answer] : [], otherAnswers],
      };
    }

    const chosen = [
      answer,
      ...friends.map(({ result }) => getChosenAnswer(question, result.answers)),
    ];
    const answers = chosen.map((one) => (one ? [one] : []));

    if (chosen.includes(undefined)) {
      return { ...item, agreement: Agreement.Neither, answers };
    }

    const { spread, isUnanimous } = getGroupSplit(question, chosen);

    return {
      ...item,
      agreement: isUnanimous ? Agreement.Agree : Agreement.Disagree,
      distance: spread,
      answers,
    };
  });
