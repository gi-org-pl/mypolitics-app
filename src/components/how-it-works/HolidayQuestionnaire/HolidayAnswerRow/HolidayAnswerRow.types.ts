import type { Orientation } from "@/types/orientation";
import type { SurveyPossibleAnswer } from "@/types/survey";

export interface HolidayAnswerRowProps {
  text: string; // the statement
  answer?: SurveyPossibleAnswer; // absent = skipped
  side?: Orientation; // the side the answer counted for
  onOpen: () => void;
}
