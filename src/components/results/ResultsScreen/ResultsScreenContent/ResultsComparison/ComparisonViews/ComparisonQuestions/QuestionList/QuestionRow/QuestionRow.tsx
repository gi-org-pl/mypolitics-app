import { useLingui } from "@lingui/react/macro";

import { AnswerScale } from "@/components/results/AnswerScale/AnswerScale";
import { AGREEMENT_LABELS } from "@/constants/comparison";
import { ROW_MARK_URLS, ROW_TINT_CLASS_NAMES } from "./QuestionRow.constants";
import type { QuestionRowProps } from "./QuestionRow.types";

// One question of a comparison: a card with the text of the question and,
// under it, everyone's answers - on the scale of an agree-or-disagree
// question, as chips for any other - with the same padding, so the answers
// belong to the question. Nothing opens: the answers of up to six people are
// all there is to see.
//
// The card is tinted by how the taker and the other side stand on the
// question, and the mark beside the question - a tick or a cross - says the
// same without the colour; it is read out as a word. A question that cannot
// be compared has neither, and says so to a screen reader.
//
// Its padding is the 16 px of the design less its 1 px border.
export const QuestionRow = ({ compared, people }: QuestionRowProps) => {
  const { i18n } = useLingui();
  const { question, agreement, answers } = compared;
  const markUrl = ROW_MARK_URLS[agreement];
  const word = i18n._(AGREEMENT_LABELS[agreement]);

  return (
    <div
      className={`flex w-full min-w-0 flex-col gap-3 rounded-2xl border border-gi-dark-ash p-3.75 ${ROW_TINT_CLASS_NAMES[agreement]}`}
    >
      <div className="flex min-w-0 items-start gap-3">
        <p className="min-w-0 grow text-base leading-[1.2] font-bold wrap-break-word text-gi-light-primary">
          {question.text}
        </p>
        {markUrl ? (
          <img src={markUrl} alt={word} className="size-6 shrink-0" />
        ) : (
          <span className="sr-only">{word}</span>
        )}
      </div>
      <AnswerScale question={question} answers={answers} people={people} />
    </div>
  );
};
