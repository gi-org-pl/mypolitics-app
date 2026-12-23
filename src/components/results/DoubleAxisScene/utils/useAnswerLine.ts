import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";

import { SAMPLE_ANSWERS } from "@/constants/module-scene";

import { HIGH_VALUE } from "../DoubleAxisScene.constants";
import type { PoleSide, PoleValues } from "../DoubleAxisScene.types";
import { answerValues } from "./answerValues";
import { getAskedSide } from "./getAskedSide";

const isBothHigh = ({ start, end }: PoleValues): boolean =>
  start >= HIGH_VALUE && end >= HIGH_VALUE;

// What the scene says: the rule before the first answer, then what the last
// answer gave, and once both sides have become high, why they can.
export const useAnswerLine = (
  own: PoleValues,
  answers: readonly number[],
  names: Record<PoleSide, string>,
): string => {
  const { t } = useLingui();
  const last = answers.at(-1);

  if (last === undefined)
    return t`Każda odpowiedź daje punkty jednej ze stron.`;

  if (
    isBothHigh(answerValues(own, answers)) &&
    !isBothHigh(answerValues(own, answers.slice(0, -1)))
  ) {
    return t`Każda strona liczy się osobno, więc obie mogą mieć wysoki wynik.`;
  }

  const name = names[getAskedSide(answers.length - 1, own)];
  const { points } = SAMPLE_ANSWERS[last];

  return points === 0
    ? t`Tym razem bez punktów dla strony „${name}”.`
    : t`${plural(points, {
        one: "+# punkt",
        few: "+# punkty",
        many: "+# punktów",
        other: "+# punktu",
      })} dla strony „${name}”.`;
};
