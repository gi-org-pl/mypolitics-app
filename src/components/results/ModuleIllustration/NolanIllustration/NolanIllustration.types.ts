import type { NolanQuadrantKey } from "@/types/results";

export interface NolanIllustrationQuadrantProps {
  quadrant: NolanQuadrantKey;
  isCurrent: boolean; // the dot stands in this quadrant
  onChoose: (quadrant: NolanQuadrantKey) => void;
}
