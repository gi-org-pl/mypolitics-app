import type { ReactNode } from "react";

export interface SurveyPageFrameProps {
  columnClassName: string; // the column the questionnaire stands in
  fundingTags?: string[]; // the funding tags of the quiz answered now; none: nothing is drawn
  children: ReactNode;
}
