import { useLingui } from "@lingui/react/macro";

import { StartButton } from "@/components/shared/StartButton/StartButton";

import { useHasStartedSurvey } from "@/utils/survey/session/useHasStartedSurvey";

import { PLAY_PROPS, RING_CLASS_NAMES } from "./QuizCardPlay.constants";
import type { QuizCardPlayProps } from "./QuizCardPlay.types";

// The round play mark of the card: the round start button, which moves
// with the card. The whole card is the link, so the mark is decoration: no
// second control, nothing for assistive technology. For a quiz the taker has
// begun the mark is the continue icon, with a tooltip for a mouse.
export const QuizCardPlay = ({
  layout,
  slug,
  projectId,
}: QuizCardPlayProps) => {
  const { t } = useLingui();
  const isContinue = useHasStartedSurvey(slug, projectId);

  return (
    <StartButton
      shape="round"
      {...PLAY_PROPS[layout]}
      isContinue={isContinue}
      title={isContinue ? t`Kontynuuj quiz` : undefined}
      className={RING_CLASS_NAMES[layout]}
    />
  );
};
