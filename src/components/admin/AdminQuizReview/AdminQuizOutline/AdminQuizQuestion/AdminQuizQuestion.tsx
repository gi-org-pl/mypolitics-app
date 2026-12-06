import type { AdminQuizQuestionProps } from "./AdminQuizQuestion.types";

// One question of the outline: its number and statement, the explanation a
// taker can open, and the answers in their order.
export const AdminQuizQuestion = ({
  number,
  question,
}: AdminQuizQuestionProps) => (
  <li className="flex flex-col gap-2 rounded-2xl border border-gi-dark-ash px-4 py-3">
    <p className="flex gap-2 text-base leading-5 font-bold">
      <span className="shrink-0 tabular-nums">{number}.</span>
      <span className="min-w-0 wrap-break-word">{question.text}</span>
    </p>
    {question.explanation && (
      <p className="text-sm leading-5 wrap-break-word text-gi-dark-gray">
        {question.explanation}
      </p>
    )}
    <ul className="flex flex-wrap gap-2">
      {question.possibleAnswers.map((answer) => (
        <li
          key={answer.id}
          className="rounded-full bg-gi-ash px-3 py-1 text-sm leading-5 wrap-break-word"
        >
          {answer.text}
        </li>
      ))}
    </ul>
  </li>
);
