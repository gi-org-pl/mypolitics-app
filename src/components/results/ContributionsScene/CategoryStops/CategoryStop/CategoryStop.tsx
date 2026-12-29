import { Switch } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { useArrowMoves } from "@/utils/compass/contributions/useArrowMoves";

import { CategoryNumber } from "../../CategoryNumber/CategoryNumber";
import type { CategoryStopProps } from "./CategoryStop.types";

// One category that moved the position: its number and colour as on the map,
// its name, a sentence of which questions moved the taker which way and how
// much, and the switch that takes the category out of the way or puts it
// back. The whole row can be pressed.
export const CategoryStop = ({ arrow, isOn, onToggle }: CategoryStopProps) => {
  const { t } = useLingui();
  const id = useId();
  const moves = useArrowMoves()(arrow);
  const first = arrow.firstQuestionNumber;
  const last = arrow.lastQuestionNumber;
  const sentence =
    first === last
      ? t`Pytanie ${first} przesunęło Cię ${moves}.`
      : t`Pytania ${first}-${last} przesunęły Cię ${moves}.`;

  return (
    <label
      htmlFor={id}
      data-testid="contributions-stop"
      className="flex cursor-pointer items-center gap-2.5 rounded-xl bg-gi-ash p-3"
    >
      <span className="self-start">
        <CategoryNumber arrow={arrow} isMuted={!isOn} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span id={`${id}-name`} className="font-bold text-gi-primary">
          {arrow.categoryName}
        </span>
        <span id={`${id}-moves`} className="text-gi-dark-gray">
          {sentence}
        </span>
      </span>
      <Switch
        id={id}
        checked={isOn}
        onCheckedChange={onToggle}
        aria-labelledby={`${id}-name`}
        aria-describedby={`${id}-moves`}
        className="shrink-0"
      />
    </label>
  );
};
