import { useLingui } from "@lingui/react/macro";

import { formatCoordinate } from "@/utils/results/compass-title/formatCoordinate";
import { CategoryNumber } from "../../../CategoryNumber/CategoryNumber";
import { ARROW_TURN } from "./TopAnswerCard.constants";
import type { TopAnswerCardProps } from "./TopAnswerCard.types";

// One answer that moved the taker along an axis: the number of its category
// on the map, the thesis of its question, the taker's answer, and which way and how far it moved them.
export const TopAnswerCard = ({ answer, axis, arrow }: TopAnswerCardProps) => {
  const { t } = useLingui();
  const towards = answer.move < 0 ? "start" : "end";
  const direction =
    axis === "horizontal"
      ? towards === "start"
        ? t`w lewo`
        : t`w prawo`
      : towards === "start"
        ? t`w dół`
        : t`w górę`;
  const amount = formatCoordinate(Math.abs(answer.move));

  return (
    <div
      data-testid="contributions-answer"
      className="flex flex-col gap-2 rounded-xl bg-gi-ash p-3"
    >
      <div className="flex gap-2.5">
        {arrow && <CategoryNumber arrow={arrow} />}
        <p className="min-w-0 text-sm leading-5 font-bold wrap-break-word text-gi-primary">
          {answer.thesis}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2.5 text-xs leading-4 text-gi-primary">
        <span className="max-w-full rounded-xl bg-white px-2.5 py-1 font-bold wrap-break-word">
          {answer.answer}
        </span>
        <span className="flex items-center gap-1.5">
          <svg
            aria-hidden="true"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            className="shrink-0"
            style={{ transform: `rotate(${ARROW_TURN[axis][towards]}deg)` }}
          >
            <path
              d="M1.5 7H12M8.5 3.5 12 7l-3.5 3.5"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{t`${direction} o ${amount}`}</span>
        </span>
      </div>
    </div>
  );
};
