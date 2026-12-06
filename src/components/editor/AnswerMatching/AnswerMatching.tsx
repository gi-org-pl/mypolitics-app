import { PHONE_MEDIA_QUERY } from "@/constants/layout";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";

import type { AnswerMatchingProps } from "./AnswerMatching.types";
import { MatchBlock } from "./MatchBlock/MatchBlock";

// The matching of a question (its Dopasowanie sub-tab): one block per
// answer, in order, with the orientations the answer supports. A pill
// dropped on a block, or picked with its plus, is added there. An answer
// without orientations says it does not count, which is fine; when no
// answer of the question counts, every block has a red edge, as the card's
// band says.
export const AnswerMatching = ({
  questionId,
  answers,
  groups,
  onChange,
}: AnswerMatchingProps) => {
  const isPhone = useMediaQuery(PHONE_MEDIA_QUERY);
  const isUnmatched =
    answers.length > 0 &&
    answers.every(({ orientations }) => orientations.length === 0);

  return (
    <ol className="flex w-full flex-col gap-2">
      {answers.map((answer) => (
        <MatchBlock
          key={answer.id}
          questionId={questionId}
          answer={answer}
          groups={groups}
          isFlagged={isUnmatched}
          isPhone={isPhone}
          onChange={(ids) => onChange(answer.id, ids)}
        />
      ))}
    </ol>
  );
};
