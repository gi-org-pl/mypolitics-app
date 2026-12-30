import { Trans } from "@lingui/react/macro";
import { useId } from "react";

import { getOrientationKinds } from "@/utils/how-it-works/getOrientationKinds";

import { HowItWorksScene } from "../HowItWorksScene/HowItWorksScene";
import { SceneStage } from "../SceneStage/SceneStage";
import { OrientationKindList } from "./OrientationKindList/OrientationKindList";
import type { OrientationSceneProps } from "./OrientationScene.types";

// What an orientation is, on everything the example quiz can give: places,
// values and characters.
export const OrientationScene = ({ orientations }: OrientationSceneProps) => {
  const headingId = useId();

  return (
    <HowItWorksScene
      headingId={headingId}
      title={<Trans>Orientacja to możliwy wynik quizu</Trans>}
      sentence={
        <Trans>
          Może nią być na przykład idea, organizacja, postać albo miejsce. Quiz
          pokazuje, do których orientacji Ci najbliżej.
        </Trans>
      }
    >
      <SceneStage>
        <div className="grid grid-cols-2 gap-x-2 gap-y-6 md:grid-cols-4 md:gap-x-3 md:gap-y-8">
          {getOrientationKinds(orientations).map((kind) => (
            <OrientationKindList key={kind.type} {...kind} />
          ))}
        </div>
      </SceneStage>
    </HowItWorksScene>
  );
};
