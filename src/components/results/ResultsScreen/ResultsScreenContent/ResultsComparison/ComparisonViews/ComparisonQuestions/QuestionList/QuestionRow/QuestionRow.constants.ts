import checkmarkIcon from "@/assets/icons/checkmark-strong.svg";
import crossIcon from "@/assets/icons/x-strong.svg";
import { Agreement } from "@/types/comparison";

// The tint of a row by how the two sides stand on its question: green where
// they agree, red where they do not, none where they cannot be compared. The
// green of the design has no token in the palette: the closest one is used.
export const ROW_TINT_CLASS_NAMES: Record<Agreement, string> = {
  [Agreement.Agree]: "bg-emerald-600/5",
  [Agreement.Disagree]: "bg-gi-red/5",
  [Agreement.Neither]: "",
};

// The mark beside the question by how the two sides stand on it: the tick
// and the cross of the questionnaire. A question that cannot be compared has
// no mark.
export const ROW_MARK_URLS: Record<Agreement, string | undefined> = {
  [Agreement.Agree]: checkmarkIcon,
  [Agreement.Disagree]: crossIcon,
  [Agreement.Neither]: undefined,
};
