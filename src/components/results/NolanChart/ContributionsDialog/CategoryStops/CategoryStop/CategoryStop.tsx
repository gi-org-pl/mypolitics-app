import { useLingui } from "@lingui/react/macro";

import { useArrowMoves } from "../../utils/useArrowMoves";
import type { CategoryStopProps } from "./CategoryStop.types";

// The line of one category that moved the position: its number and colour
// as on the map, its name, and a sentence of which questions moved the
// taker which way and how much.
export const CategoryStop = ({ arrow }: CategoryStopProps) => {
  const { t } = useLingui();
  const moves = useArrowMoves()(arrow);
  const first = arrow.firstQuestionNumber;
  const last = arrow.lastQuestionNumber;
  const sentence =
    first === last
      ? t`Pytanie ${first} przesunęło Cię ${moves}.`
      : t`Pytania ${first}-${last} przesunęły Cię ${moves}.`;

  return (
    <div data-testid="contributions-stop" className="flex items-start gap-2.5">
      <span
        aria-hidden="true"
        className="flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] leading-none font-bold text-white"
        style={{ backgroundColor: arrow.color }}
      >
        {arrow.number}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="font-bold text-gi-primary">{arrow.categoryName}</p>
        <p className="text-gi-dark-gray">{sentence}</p>
      </div>
    </div>
  );
};
