import type { Orientation } from "@/types/orientation";

export interface AxisGroupMarkerProps {
  orientation: Pick<Orientation, "imageUrl" | "color" | "type" | "avatar">; // who the marker stands for
  position: number; // where it is drawn, in percent of the bar
}
