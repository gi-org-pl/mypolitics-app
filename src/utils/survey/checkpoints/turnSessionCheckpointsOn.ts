import type { SurveySessionAction } from "@/types/survey";

// Checkpoints back on after an opt-out. The phase stays: the next card comes
// where the engine places it, after a question done from now on, so a card
// that was passed or missed does not come back.
export const turnSessionCheckpointsOn: SurveySessionAction = (
  _survey,
  session,
) =>
  session.areCheckpointsOff
    ? { ...session, areCheckpointsOff: false }
    : session;
