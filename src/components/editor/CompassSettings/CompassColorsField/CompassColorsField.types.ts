import type { NolanQuadrantKey } from "@/types/results";

export interface CompassColorsFieldProps {
  colors: Record<NolanQuadrantKey, string>; // each corner's colour now
  isPhone?: boolean; // the palette is a sheet from the bottom
  onChange: (corner: NolanQuadrantKey, color: string) => void;
}
