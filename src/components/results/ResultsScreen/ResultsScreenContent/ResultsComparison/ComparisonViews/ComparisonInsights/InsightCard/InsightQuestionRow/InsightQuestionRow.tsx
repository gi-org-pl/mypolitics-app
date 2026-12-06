import { useLingui } from "@lingui/react/macro";

import { AnswerChip } from "./AnswerChip/AnswerChip";
import type { InsightQuestionRowProps } from "./InsightQuestionRow.types";

// One question of a card: its text, and each answer given as a chip with the
// icons of the people who chose it. Answers everyone shares are one chip; an
// orientation with several answers has a chip for each.
export const InsightQuestionRow = ({
  insight,
  people,
}: InsightQuestionRowProps) => {
  const { t } = useLingui();

  return (
    <li className="flex min-w-0 flex-col gap-1.5">
      <p className="text-sm leading-5 wrap-break-word text-gi-primary">
        {insight.question.text}
      </p>
      <ul aria-label={t`Odpowiedzi`} className="flex flex-wrap gap-1.5">
        {insight.answers.map(({ answer, people: chosenBy }) => (
          <AnswerChip
            key={answer.id}
            text={answer.text}
            people={chosenBy.map((person) => people[person])}
          />
        ))}
      </ul>
    </li>
  );
};
