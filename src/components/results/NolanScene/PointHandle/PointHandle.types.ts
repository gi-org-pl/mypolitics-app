import type { CompassPlanePoint } from "@/types/results";

export interface PointHandleProps {
  point: CompassPlanePoint; // where the dot of the map stands
  description: string; // where that is, in words, said after every move
  onMove: (point: CompassPlanePoint) => void;
  onHoldChange: (isHeld: boolean) => void; // the handle was picked up, or let go
}
