import { INFO_PHASES } from "@/constants/survey";
import { canHaveCheckpoints } from "@/utils/checkpoint/engine/canHaveCheckpoints";
import { useSurveySession } from "@/utils/survey/session/useSurveySession";
import { useCanSwipe } from "@/utils/survey/swipe/useCanSwipe";

import type { SurveyControlsOptionsProps } from "../SurveyControls.types";
import { SurveyOptions } from "./SurveyOptions/SurveyOptions";
import { useHadRememberedDemographics } from "./utils/useHadRememberedDemographics";

// The button of the settings of the quiz: always there, since it is the one
// way to start the quiz over. The options of the quiz are in its dialog while
// questions are still to come - the checkpoints, unless the quiz is too short
// to have one, answering by swiping where the quiz and the device have it,
// and the demographics once the browser remembers them - and starting over is
// in it at every step, left to the slider to refuse where there is nothing to
// start over from.
export const SurveyControlsOptions = ({
  survey,
  isResetDisabled,
  onReset,
}: SurveyControlsOptionsProps) => {
  const { session, turnCheckpointsOn, turnCheckpointsOff } =
    useSurveySession(survey);
  const isAsking = INFO_PHASES.includes(session.phase);
  const hasCheckpoints = isAsking && canHaveCheckpoints(survey);
  const canSwipe = useCanSwipe(survey) && isAsking;
  const hasDemographics = useHadRememberedDemographics() && isAsking;

  return (
    <SurveyOptions
      hasCheckpoints={hasCheckpoints}
      canSwipe={canSwipe}
      hasDemographics={hasDemographics}
      areCheckpointsOn={!session.areCheckpointsOff}
      onCheckpointsChange={(areOn) =>
        areOn ? turnCheckpointsOn() : turnCheckpointsOff()
      }
      isResetDisabled={isResetDisabled}
      onReset={onReset}
    />
  );
};
