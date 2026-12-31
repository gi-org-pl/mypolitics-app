import type { Survey } from "@/types/survey";

export interface SurveyProbeOfferProps {
  survey: Survey; // the survey of a study; everything said about it comes from here
  onTake: () => void;
  onPass: () => void;
}
