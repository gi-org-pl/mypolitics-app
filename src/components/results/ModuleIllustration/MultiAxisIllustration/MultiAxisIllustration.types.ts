import type { Orientation } from "@/types/orientation";

// One axis of the illustrated group: its two poles and the share of the
// start pole.
export interface MultiAxisIllustrationAxisShape {
  id: string;
  start: Orientation;
  end: Orientation;
  value: number;
}

export interface MultiAxisIllustrationAxisProps {
  axis: MultiAxisIllustrationAxisShape;
  isNarrow?: boolean; // a narrower axis of the group: drawn a little apart from the main one
}
