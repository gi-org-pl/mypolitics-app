import type { PoleValues } from "@/types/module-scene";
import { useSampleStatements } from "@/utils/module-scene/samples/useSampleStatements";
import { useSceneName } from "@/utils/module-scene/useSceneName";
import { toSingleLine } from "@/utils/text/toSingleLine";

import type { PlayedAxis } from "../MultiAxisScene.types";
import { getAskedAxis } from "./getAskedAxis";

// The sample statements of the scene, two for every axis: one for each of
// its sides. Neighbours are worded differently.
export const useAxisStatements = (
  axes: readonly PlayedAxis[],
  own: readonly PoleValues[],
): string[] => {
  const speakFor = useSampleStatements();
  const nameless = useSceneName({});

  return [...axes, ...axes].map((axis, index) => {
    const { place, round, side } = getAskedAxis(index, own);
    const wordings = speakFor(
      toSingleLine(axis[side].orientation.name) || nameless,
    );

    return wordings[(place + round) % wordings.length];
  });
};
