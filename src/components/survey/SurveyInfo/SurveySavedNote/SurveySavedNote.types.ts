import type { SavedNotice, SavedStatus } from "../SurveyInfo.types";

export interface SurveySavedNoteProps extends SavedNotice {
  status: SavedStatus;
}
