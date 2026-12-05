import { ORIENTATION_COVERAGE_THRESHOLD } from "@/constants/comparison";
import type { OrientationCoverage } from "@/types/comparison";

// Whether an orientation answered enough of the quiz to be put on the axes
// and the compass of a comparison: at least the threshold share of the
// questions.
export const isCoverageEnough = ({ share }: OrientationCoverage): boolean =>
  share >= ORIENTATION_COVERAGE_THRESHOLD;
