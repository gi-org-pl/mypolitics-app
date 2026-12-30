import type { Survey } from "@/types/survey";
import { bindSessionAction } from "@/utils/survey/session/bindSessionAction";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";

import { openSessionQuestion } from "./openSessionQuestion";

// The survey of a study comes on screen. Called for one that is on screen
// already, it changes nothing.
export const openProbe = (probe: Survey): void =>
  bindSessionAction(getSurveySessionStore(probe), probe, openSessionQuestion)();
