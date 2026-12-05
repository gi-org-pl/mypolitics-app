import type { Orientation } from "@/types/orientation";

export interface UniversalAxisDetailsProps {
  start?: Orientation; // the orientation of the mark at the start, when the bar draws one
  end?: Orientation; // the same at the end
}

export interface UniversalAxisDetailsMarkProps {
  side: "start" | "end";
  orientation?: Orientation;
  onOpen: (orientation: Orientation) => void;
}
