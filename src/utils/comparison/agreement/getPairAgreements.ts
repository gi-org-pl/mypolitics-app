import type { PairAgreement } from "@/types/comparison";
import type { ResultAnswer } from "@/types/results";
import type { Survey } from "@/types/survey";

import { getAnswersAgreement } from "./getAnswersAgreement";

// The agreement of every pair of the people of a comparison, each pair once:
// the first person with each of the others, then the second with each after
// them, and so on. A person is the list of their answers, in the order of the
// comparison, the taker first.
export const getPairAgreements = (
  survey: Pick<Survey, "questions">,
  people: readonly (readonly ResultAnswer[])[],
): PairAgreement[] =>
  people.flatMap((first, firstIndex) =>
    people.slice(firstIndex + 1).map((second, offset) => ({
      first: firstIndex,
      second: firstIndex + 1 + offset,
      score: getAnswersAgreement(survey, first, second),
    })),
  );
