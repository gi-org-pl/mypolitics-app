import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";

import { SAMPLE_ANSWERS } from "@/constants/module-scene";
import type { AxisScale } from "@/types/axis";
import type { PoleSide, PoleValues } from "@/types/module-scene";
import { answerValues } from "@/utils/module-scene/axis/answerValues";
import { getAskedSide } from "@/utils/module-scene/axis/getAskedSide";
import { HIGH_VALUE } from "../DoubleAxisScene.constants";

const isBothHigh = ({ start, end }: PoleValues): boolean =>
  start >= HIGH_VALUE && end >= HIGH_VALUE;

// What the scene says: the rule before the first answer, then what the last
// answer gave, and once both sides of a separate bar have become high, why
// they can.
export const useAnswerLine = (
  own: PoleValues,
  answers: readonly number[],
  names: Record<PoleSide, string>,
  scale?: AxisScale,
): string => {
  const { t } = useLingui();
  const last = answers.at(-1);

  if (last === undefined)
    return t`Każda odpowiedź daje punkty jednej ze stron.`;

  if (
    scale === "separate" &&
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
