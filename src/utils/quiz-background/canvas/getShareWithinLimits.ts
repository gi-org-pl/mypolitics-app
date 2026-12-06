import { getContrastRatio } from "@/utils/color/getContrastRatio";
import { mixColors } from "@/utils/color/mixColors";

// Steps of the search: the share is then known to within 1/2^18.
const SEARCH_STEPS = 18;

// The largest share of a colour that can be mixed into the base while the
// mix stays within a luminance ratio of the base and keeps the text readable
// on it. A binary search, since both ratios grow with the share.
export const getShareWithinLimits = ({
  base,
  color,
  maxRatio,
  text,
  minTextContrast,
}: {
  base: string;
  color: string;
  maxRatio: number;
  text: string;
  minTextContrast: number;
}): number => {
  let low = 0;
  let high = 1;

  for (let step = 0; step < SEARCH_STEPS; step += 1) {
    const middle = (low + high) / 2;
    const mixed = mixColors(base, color, middle) ?? base;
    const isCalm = (getContrastRatio(mixed, base) ?? 1) <= maxRatio;
    const isReadable = (getContrastRatio(mixed, text) ?? 0) >= minTextContrast;

    if (isCalm && isReadable) {
      low = middle;
    } else {
      high = middle;
    }
  }

  return low;
};
