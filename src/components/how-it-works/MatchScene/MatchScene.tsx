import { Trans } from "@lingui/react/macro";
import { useId } from "react";

import { getCharacterRanking } from "@/utils/how-it-works/getCharacterRanking";

import { HowItWorksScene } from "../HowItWorksScene/HowItWorksScene";
import { SceneStage } from "../SceneStage/SceneStage";
import { HolidayMatch } from "./HolidayMatch/HolidayMatch";
import type { MatchSceneProps } from "./MatchScene.types";

// From the same answers to the character that matches them best.
export const MatchScene = ({ result, isOwn }: MatchSceneProps) => {
  const headingId = useId();

  return (
    <HowItWorksScene
      headingId={headingId}
      title={<Trans>Najwyższy procent to Twój wynik</Trans>}
      sentence={
        <Trans>
          Najbliższa orientacja określana jest na podstawie wyniku procentowego.
        </Trans>
      }
    >
      <SceneStage isOwn={isOwn}>
        <HolidayMatch ranking={getCharacterRanking(result)} />
      </SceneStage>
    </HowItWorksScene>
  );
};
