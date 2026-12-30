import { FundingMarks } from "@/components/shared/FundingMarks/FundingMarks";
import {
  QUIZ_LANDING_CONTAINER_CLASS_NAME,
  STICKY_START_YIELD_ATTRIBUTE,
} from "@/constants/quiz-landing";
import { getQuizFunding } from "@/utils/survey/getQuizFunding";

import type { QuizFundingProps } from "./QuizFunding.types";

// The marking of the programmes that paid for a quiz, by its funding tags: the
// last thing before the footer on the quiz's landing page and under a result
// of it.
export const QuizFunding = ({ tags }: QuizFundingProps) => {
  const funding = getQuizFunding(tags);

  if (funding.length === 0) return null;

  return (
    <div {...{ [STICKY_START_YIELD_ATTRIBUTE]: "" }} className="bg-white">
      <div
        className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} flex flex-col gap-8 py-8 md:py-10`}
      >
        {funding.map((marks) => (
          <FundingMarks key={marks.signs.at(-1)} marks={marks} />
        ))}
      </div>
    </div>
  );
};
