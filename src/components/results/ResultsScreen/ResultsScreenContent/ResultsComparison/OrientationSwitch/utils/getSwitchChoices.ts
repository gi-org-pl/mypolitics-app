import { ORIENTATION_SWITCH_COUNT } from "@/constants/comparison";
import type { OrientationChoice } from "@/types/comparison";
import { sortChoicesByScore } from "@/utils/comparison/orientation/sortChoicesByScore";

import type { SwitchChoices } from "../OrientationSwitch.types";

// What the quick switch offers: the orientation compared now, and the
// closest few others of the same type. Nothing when the current one is not
// among the choices.
export const getSwitchChoices = (
  choices: readonly OrientationChoice[],
  currentId: string,
): SwitchChoices | undefined => {
  const current = choices.find(
    ({ orientation }) => orientation.id === currentId,
  );

  if (!current) return undefined;

  const others = sortChoicesByScore(
    choices.filter(
      ({ orientation }) =>
        orientation.id !== currentId &&
        orientation.type === current.orientation.type,
    ),
  ).slice(0, ORIENTATION_SWITCH_COUNT);

  return { current, others };
};
