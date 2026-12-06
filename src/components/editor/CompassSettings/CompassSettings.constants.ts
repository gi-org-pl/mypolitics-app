import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { NolanPoleSide, NolanQuadrantKey } from "@/types/results";

// The corners of the map in reading order, as a colour button names one (in
// lower case, under the button) and as the names editor heads its row.
export const COMPASS_CORNERS: readonly {
  key: NolanQuadrantKey;
  name: MessageDescriptor;
  heading: MessageDescriptor;
}[] = [
  { key: "topLeft", name: msg`lewa góra`, heading: msg`Lewa góra` },
  { key: "topRight", name: msg`prawa góra`, heading: msg`Prawa góra` },
  { key: "bottomLeft", name: msg`lewy dół`, heading: msg`Lewy dół` },
  { key: "bottomRight", name: msg`prawy dół`, heading: msg`Prawy dół` },
];

// The axis kind of each side of the compass.
export const COMPASS_AXIS_KINDS = {
  x: "compass_x",
  y: "compass_y",
} as const;

// The ends of the two axes, each named by its axis and side: the horizontal
// axis's start is its left end, the vertical axis's start its bottom.
export const COMPASS_POLES: readonly {
  axis: "horizontal" | "vertical";
  side: NolanPoleSide;
  name: MessageDescriptor;
}[] = [
  { axis: "horizontal", side: "start", name: msg`lewa strona` },
  { axis: "horizontal", side: "end", name: msg`prawa strona` },
  { axis: "vertical", side: "start", name: msg`dół` },
  { axis: "vertical", side: "end", name: msg`góra` },
];
