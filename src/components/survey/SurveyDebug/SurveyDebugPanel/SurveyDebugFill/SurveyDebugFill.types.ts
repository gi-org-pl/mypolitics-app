import type { AnswerPicker, FillScope } from "@/types/debug";
import type { Survey } from "@/types/survey";

export interface SurveyDebugFillProps {
  survey: Survey;
  onFill: (pick: AnswerPicker, scope: FillScope, count?: number) => void;
}

export interface FillSourceOption {
  id: string; // `RANDOM_FILL_SOURCE` or an orientation identifier
  label: string;
}
