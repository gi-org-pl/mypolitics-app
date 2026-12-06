import { Agreement } from "@/types/comparison";

// The parts of the split, in their order on the bar and in the legend.
export const SPLIT_ORDER: readonly Agreement[] = [
  Agreement.Agree,
  Agreement.Disagree,
  Agreement.Neither,
];

// The colour of each part: the green and the red of the marks of the
// question list, and the grey of a question that cannot be compared. The
// green of the design has no token in the palette: the closest one is used.
export const SPLIT_COLOR_CLASS_NAMES: Record<Agreement, string> = {
  [Agreement.Agree]: "bg-emerald-600",
  [Agreement.Disagree]: "bg-gi-red",
  [Agreement.Neither]: "bg-gi-dark-ash",
};
