import { useLingui } from "@lingui/react/macro";

import type { PoleSide, PoleValues } from "../DoubleAxisScene.types";
import { getAskedSide } from "./getAskedSide";

// The sample statements of the scene, by turns for one side and the other.
export const useStatements = (
  names: Record<PoleSide, string>,
  own: PoleValues,
): string[] => {
  const { t } = useLingui();
  const first = names[getAskedSide(0, own)];
  const second = names[getAskedSide(1, own)];

  return [
    t`Bliżej mi do strony „${first}”.`,
    t`Bliżej mi do strony „${second}”.`,
    t`W tej sprawie rację ma „${first}”.`,
    t`W tej sprawie rację ma „${second}”.`,
    t`Częściej przekonuje mnie „${first}”.`,
    t`Częściej przekonuje mnie „${second}”.`,
  ];
};
