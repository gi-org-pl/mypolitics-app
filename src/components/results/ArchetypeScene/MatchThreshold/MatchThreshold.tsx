import { AXIS_LINE_BACKGROUND_CLASS_NAME } from "@/constants/axis";
import { TINT_CLASS_NAME } from "@/constants/motion";

interface MatchThresholdProps {
  from: number; // the percent where the band starts
  label: string;
  value: number; // the percent of the match
}

// The place on the bar where a band of a match starts, and its name, which
// turns dark once the percent gets there.
export const MatchThreshold = ({ from, label, value }: MatchThresholdProps) => (
  <div
    className="absolute inset-y-0 flex w-0 flex-col items-center"
    style={{ left: `${from}%` }}
  >
    <span className={`h-8 w-px shrink-0 ${AXIS_LINE_BACKGROUND_CLASS_NAME}`} />
    <span
      className={`mt-1 text-xs leading-4 font-bold whitespace-nowrap ${TINT_CLASS_NAME} ${value >= from ? "text-gi-primary" : "text-gi-primary/70"}`}
    >
      {label}
    </span>
  </div>
);
