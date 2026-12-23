import type { PoleSide, PoleValues } from "@/types/module-scene";

// Which side the statement of a place in the scene speaks for: in turns,
// from the side that has less, where an answer in favour is seen best.
export const getAskedSide = (index: number, own: PoleValues): PoleSide => {
  const sides: PoleSide[] =
    own.start <= own.end ? ["start", "end"] : ["end", "start"];

  return sides[index % sides.length];
};
