import type { PoleSide, PoleValues } from "@/types/module-scene";
import { getAskedSide } from "@/utils/module-scene/axis/getAskedSide";
import { useSampleStatements } from "@/utils/module-scene/samples/useSampleStatements";

// The sample statements of the scene, by turns for one side and the other.
export const useStatements = (
  names: Record<PoleSide, string>,
  own: PoleValues,
): string[] => {
  const speakFor = useSampleStatements();
  const first = speakFor(names[getAskedSide(0, own)]);
  const second = speakFor(names[getAskedSide(1, own)]);

  return first.flatMap((statement, index) => [statement, second[index]]);
};
