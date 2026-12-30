import { Trans } from "@lingui/react/macro";

import { ANSWER_KIND_ICONS } from "@/constants/answer-step-icons";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { TINT_CLASS_NAME } from "@/constants/motion";

import type { HolidayAnswerRowProps } from "./HolidayAnswerRow.types";

// A given answer on one line: its mark, the statement and a disc in the
// colour of the side for each point. A press asks the question again.
export const HolidayAnswerRow = ({
  text,
  answer,
  side,
  onOpen,
}: HolidayAnswerRowProps) => (
  <button
    type="button"
    onClick={onOpen}
    className={`flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-3xl border border-gi-dark-ash bg-white px-4 py-2.5 text-left text-base leading-5 text-gi-dark-gray hover:bg-gi-ash ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
  >
    <img
      src={ANSWER_KIND_ICONS[answer?.step ?? "custom"]}
      alt={answer?.text ?? ""}
      className="size-6 shrink-0"
    />
    <span className="min-w-0 grow font-bold wrap-break-word">{text}</span>
    {answer && side ? (
      <>
        <span className="sr-only">
          {side.name}: {answer.weight}
        </span>
        <span aria-hidden="true" className="flex shrink-0 gap-1">
          {[...Array(answer.weight).keys()].map((point) => (
            <span
              key={point}
              className="size-4 rounded-full"
              style={{ backgroundColor: side.color }}
            />
          ))}
        </span>
      </>
    ) : (
      <span className="shrink-0 text-sm">
        <Trans>Pominięte</Trans>
      </span>
    )}
  </button>
);
