import type { CompassMapPoint } from "../CompassMap.types";

export interface CompassMapRegionProps {
  region: readonly CompassMapPoint[]; // the region in compass units, as the map is given it
  color?: string; // a CSS colour: the region of another person of a comparison, light and outlined in it. Absent = the taker's region
  isOutlined?: boolean; // the taker's region beside others: lighter, with a thin outline
}
