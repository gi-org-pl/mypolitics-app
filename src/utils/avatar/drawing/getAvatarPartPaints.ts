import type { AvatarPartDrawing } from "@/types/avatar";

const PAINT_NAME = /\{(\w+)/g;

// The paints a part's drawing takes: those its markup fills in, those a
// layer is drawn with or without, and those it has a default for - the
// colours worth offering for that part (a shirt's collar, a tie's colour).
export const getAvatarPartPaints = ({
  layers,
  defaults = {},
}: AvatarPartDrawing): string[] => {
  const paints = new Set(Object.keys(defaults));

  for (const { markup, when, unless } of layers) {
    for (const [, name] of markup.matchAll(PAINT_NAME)) paints.add(name);
    if (when !== undefined) paints.add(when);
    if (unless !== undefined) paints.add(unless);
  }

  return [...paints];
};
