import type { Survey } from "@/types/survey";

export interface SurveyInfoProps {
  survey: Survey;
}

// Whether the answers given so far are in the storage of the browser.
export type SavedStatus =
  | "waiting" // there is nothing to save yet
  | "saved"
  | "failed"; // the browser refuses the storage, or a write to it

export interface SavedNotice {
  isFresh: boolean; // an answer was saved a moment ago
  announced?: SavedStatus; // what a screen reader is told now
}
