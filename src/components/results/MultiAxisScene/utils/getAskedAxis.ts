import type { PoleSide, PoleValues } from "@/types/module-scene";
import { getAskedSide } from "@/utils/module-scene/axis/getAskedSide";

// Which axis a statement of the scene asks about, and for which of its
// sides it speaks: the axes in turns, and with each round their sides.
export const getAskedAxis = (
  index: number,
  own: readonly PoleValues[],
): { place: number; round: number; side: PoleSide } => {
  const place = index % own.length;
  const round = Math.floor(index / own.length);

  return { place, round, side: getAskedSide(round, own[place]) };
};
