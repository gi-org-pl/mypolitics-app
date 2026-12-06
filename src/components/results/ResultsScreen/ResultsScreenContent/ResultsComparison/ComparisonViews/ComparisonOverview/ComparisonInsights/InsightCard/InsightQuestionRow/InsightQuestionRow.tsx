import { AnswerScale } from "@/components/results/AnswerScale/AnswerScale";

import type { InsightQuestionRowProps } from "./InsightQuestionRow.types";
import { toPersonAnswers } from "./utils/toPersonAnswers";

// One question of a card: its text, and under it everyone's answers - on
// the scale of an agree-or-disagree question, as chips for any other - as
// the questions view draws them.
export const InsightQuestionRow = ({
  insight,
  people,
}: InsightQuestionRowProps) => (
  <li className="flex min-w-0 flex-col gap-2">
    <p className="text-base leading-[1.2] font-bold wrap-break-word text-gi-light-primary">
      {insight.question.text}
    </p>
    <AnswerScale
      question={insight.question}
      answers={toPersonAnswers(insight, people.length)}
      people={people}
    />
  </li>
);
