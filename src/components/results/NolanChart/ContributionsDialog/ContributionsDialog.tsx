import { useLingui } from "@lingui/react/macro";
import { lazy, useCallback, useId, useState } from "react";

import { LazyScene } from "@/components/results/LazyScene/LazyScene";
import { SceneDialog } from "@/components/results/SceneDialog/SceneDialog";
import { useContributionsDescription } from "@/utils/compass/contributions/useContributionsDescription";
import { useOpeningCount } from "@/utils/module-scene/useOpeningCount";

import type { ContributionsDialogProps } from "./ContributionsDialog.types";

const ContributionsScene = lazy(() =>
  import("@/components/results/ContributionsScene/ContributionsScene").then(
    ({ ContributionsScene }) => ({ default: ContributionsScene }),
  ),
);

// How the answers built the result's position on the compass, in the dialog
// of the scenes: the way to the result, to be taken apart. Its script is
// asked for when the dialog first opens; when it could not be loaded, the
// moves of the categories are told in words. Closing the dialog hands the
// focus back to the action that opened it.
export const ContributionsDialog = ({
  note,
  isOpen,
  onClose,
  ...scene
}: ContributionsDialogProps) => {
  const { t } = useLingui();
  const descriptionId = useId();
  const openingCount = useOpeningCount(isOpen);
  const [hasFailed, setHasFailed] = useState(false);
  const markFailed = useCallback(() => setHasFailed(true), []);
  const description = useContributionsDescription(scene.contributions.arrows);

  return (
    <SceneDialog
      title={t`Droga do wyniku`}
      descriptionId={descriptionId}
      note={note}
      isWide={!hasFailed}
      isOpen={isOpen}
      onClose={onClose}
    >
      <p
        id={descriptionId}
        hidden={!hasFailed}
        className="text-base leading-6 text-gi-primary"
      >
        {description}
      </p>
      {!hasFailed && (
        <LazyScene key={openingCount} onFail={markFailed}>
          <ContributionsScene {...scene} />
        </LazyScene>
      )}
    </SceneDialog>
  );
};
