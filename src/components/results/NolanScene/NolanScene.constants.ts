import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { NolanLevel } from "@/types/results";

// How far a press of a row's arrow and of an arrow key moves the point, in
// parts of an axis from the middle to its end.
export const ROW_STEP = 0.2;
export const KEY_STEP = 0.1;

// What the scene says before the point was moved, and then of how far from
// the middle it stands.
export const REST_LINE = msg`Każda odpowiedź przesuwa punkt.`;

export const LEVEL_LINES: Record<NolanLevel, MessageDescriptor> = {
  centre: msg`Blisko środka żadna strona nie przeważa.`,
  moderate: msg`Im dalej od środka, tym wyraźniejszy wynik.`,
  extreme: msg`Na skraju jedna strona ma prawie wszystko.`,
};
