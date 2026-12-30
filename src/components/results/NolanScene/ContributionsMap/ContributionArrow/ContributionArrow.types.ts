import type { CompassPlanePoint } from "@/types/results";

export interface ContributionArrowProps {
  from: CompassPlanePoint; // in percentages of the map's side
  to: CompassPlanePoint;
  gap: number; // how far before `to` the head stops
  color: string; // a CSS colour, the category's
  isHidden?: boolean; // drawn back into its start. Default false
  isMuted?: boolean; // stepped back beside the picked one. Default false
}
