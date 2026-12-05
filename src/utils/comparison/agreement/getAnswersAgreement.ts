import type { ResultAnswer } from "@/types/results";
import type { Survey } from "@/types/survey";
import { getChosenAnswer } from "@/utils/comparison/answers/getChosenAnswer";

import { getAgreementShare } from "./getAgreementShare";
import { getQuestionAgreement } from "./getQuestionAgreement";

// The agreement score of two people from their answers, 0-100: the rule of
// getAgreementScore for a friend, with neither of the two being the taker.
// Each question is held up by the answer of the first against the answer the
// second chose; a question one of them did not answer is not counted. There
// is no score when no question agrees or disagrees.
export const getAnswersAgreement = (
  survey: Pick<Survey, "questions">,
  first: readonly ResultAnswer[],
  second: readonly ResultAnswer[],
): number | undefined =>
  getAgreementShare(
    survey.questions.map((question) => {
      const answer = getChosenAnswer(question, second);

      return getQuestionAgreement(
        getChosenAnswer(question, first),
        answer ? [answer] : [],
      );
    }),
  );
