import { Trans } from "@lingui/react/macro";

import { AMBIENT_PACE_CLASS_NAME } from "@/constants/motion";

import type { SceneStageProps } from "./SceneStage.types";

// The surface a picture of the page stands on. It tells a screen reader whose
// answers the picture is drawn from, and what is on it moves at the pace of a
// scene.
export const SceneStage = ({ ref, isOwn, children }: SceneStageProps) => (
  <div
    ref={ref}
    className={`relative w-full rounded-4xl bg-gi-ash p-4 text-gi-primary md:p-8 ${AMBIENT_PACE_CLASS_NAME}`}
  >
    {isOwn !== undefined && (
      <p className="sr-only">
        {isOwn ? (
          <Trans>Twoje odpowiedzi</Trans>
        ) : (
          <Trans>Przykładowe odpowiedzi</Trans>
        )}
      </p>
    )}
    {children}
  </div>
);
