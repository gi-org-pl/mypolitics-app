import { INFO_PHASES } from "@/constants/survey";
import { canHaveCheckpoints } from "@/utils/checkpoint/engine/canHaveCheckpoints";
import { useSurveySession } from "@/utils/survey/session/useSurveySession";
import { useCanSwipe } from "@/utils/survey/swipe/useCanSwipe";

import type { SurveyControlsOptionsProps } from "../SurveyControls.types";
import { SurveyOptions } from "./SurveyOptions/SurveyOptions";
import { useHadRememberedDemographics } from "./utils/useHadRememberedDemographics";

// The button of the quiz options, where the session still has questions to
// come: the checkpoints, unless the quiz is too short to have one, answering
// by swiping where the quiz and the device have it, and the demographics once
// the browser remembers them. A quiz with none of these has no button.
export const SurveyControlsOptions = ({
  survey,
}: SurveyControlsOptionsProps) => {
  const { session, turnCheckpointsOn, turnCheckpointsOff } =
    useSurveySession(survey);
  const hasCheckpoints = canHaveCheckpoints(survey);
  const canSwipe = useCanSwipe(survey);
  const hasDemographics = useHadRememberedDemographics();

  if (!INFO_PHASES.includes(session.phase)) return null;
  if (!hasCheckpoints && !canSwipe && !hasDemographics) return null;

  return (
    <SurveyOptions
      hasCheckpoints={hasCheckpoints}
      canSwipe={canSwipe}
      hasDemographics={hasDemographics}
      areCheckpointsOn={!session.areCheckpointsOff}
      onCheckpointsChange={(areOn) =>
        areOn ? turnCheckpointsOn() : turnCheckpointsOff()
      }
    />
  );
};
