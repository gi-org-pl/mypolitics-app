import type { LandingQuiz } from "@/utils/editor-landing/getLandingQuizzes";

export interface EditorLandingReportProps {
  quiz: LandingQuiz; // the example quiz the sample is about, written whole
  text: string; // who the report is prepared for, in the words of the page
}
