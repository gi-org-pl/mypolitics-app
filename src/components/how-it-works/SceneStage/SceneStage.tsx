import { Trans } from "@lingui/react/macro";

import { AMBIENT_PACE_CLASS_NAME } from "@/constants/motion";

import type { SceneStageProps } from "./SceneStage.types";

// The surface a picture of the result stands on. It says whose answers the
// picture is drawn from, and what is on it moves at the pace of a scene.
export const SceneStage = ({ ref, isOwn, children }: SceneStageProps) => (
  <div
    ref={ref}
    className={`flex w-full flex-col gap-4 rounded-4xl bg-gi-ash p-4 text-gi-primary md:gap-6 md:p-8 ${AMBIENT_PACE_CLASS_NAME}`}
  >
    <p className="text-sm leading-4.5 text-gi-dark-gray">
      {isOwn ? (
        <Trans>Twoje odpowiedzi</Trans>
      ) : (
        <Trans>Przykładowe odpowiedzi</Trans>
      )}
    </p>
    {children}
  </div>
);
