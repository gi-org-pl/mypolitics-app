import { useLingui } from "@lingui/react/macro";

import {
  SAMPLE_ANSWER_MAX_POINTS,
  SAMPLE_ANSWERS,
} from "@/constants/module-scene";
import type { Orientation } from "@/types/orientation";
import { addAnswers } from "@/utils/module-scene/samples/addAnswers";
import { toShares } from "@/utils/module-scene/samples/toShares";
import { hasOrientationTitle } from "@/utils/results/hasOrientationTitle";
import { isAxisEmphasised } from "@/utils/results/isAxisEmphasised";

interface BarState {
  orientation: Orientation;
  own: number; // the percent before any answer
  marker: number | false;
  answers: readonly number[];
}

// What the scene says: the rule before the first answer, then what the last
// answer gave of what it could, and the reference line at the moment the
// bar passes it.
export const usePointsLine = ({
  orientation,
  own,
  marker,
  answers,
}: BarState): string => {
  const { t } = useLingui();
  const last = answers.at(-1);

  if (last === undefined)
    return t`Pasek pokazuje, jaka część możliwych punktów jest Twoja.`;

  const isOverLine = (given: readonly number[]) =>
    isAxisEmphasised(
      { orientation, value: addAnswers(own, toShares(given)) },
      marker,
    );
  const isOver = isOverLine(answers);
  const hasPassed = isOver !== isOverLine(answers.slice(0, -1));

  if (hasPassed && marker !== false && hasOrientationTitle(orientation)) {
    return isOver
      ? t`Wynik przekracza linię, więc nazwa nabiera koloru.`
      : t`Poniżej linii nazwa traci kolor.`;
  }

  const { points } = SAMPLE_ANSWERS[last];

  return t`Ta odpowiedź daje ${points} z ${SAMPLE_ANSWER_MAX_POINTS} możliwych punktów.`;
};
