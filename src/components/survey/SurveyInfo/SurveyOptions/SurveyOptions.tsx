import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";
import { lazy, Suspense, useState } from "react";

import cogIcon from "@/assets/icons/cog.svg";
import { ErrorBoundary } from "@/components/shared/ErrorBoundary/ErrorBoundary";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { BUTTON_CLASS_NAME } from "./SurveyOptions.constants";
import type { SurveyOptionsProps } from "./SurveyOptions.types";
import { isOptionsDialogLoadError } from "./utils/isOptionsDialogLoadError";
import { loadOptionsDialog } from "./utils/loadOptionsDialog";

// `lazy` keeps what its download ended with, a failure too, so a failed one
// is replaced by a fresh `lazy` that downloads again.
const createOptionsDialog = () => lazy(loadOptionsDialog);

// The button of the options and their dialog, downloaded when it is first
// opened. When the download fails nothing opens, and the next press downloads
// again. An error inside the dialog goes on to the error screen of the route.
export const SurveyOptions = ({
  hasCheckpoints,
  hasDemographics,
  areCheckpointsOn,
  onCheckpointsChange,
}: SurveyOptionsProps) => {
  const [OptionsDialog, setOptionsDialog] = useState(createOptionsDialog);
  const [isOpen, setOpen] = useState(false);
  const [dialogError, setDialogError] = useState<{ error: unknown }>();

  const handleError = (error: unknown) => {
    if (isOptionsDialogLoadError(error)) {
      setOpen(false);
      setOptionsDialog(createOptionsDialog);
    } else {
      setDialogError({ error });
    }
  };

  if (dialogError) throw dialogError.error;

  return (
    <>
      <Button
        type="ghost"
        variant="primary"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className={BUTTON_CLASS_NAME}
      >
        <span className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
            style={getIconMaskStyle(cogIcon)}
          />
          <Trans>Opcje</Trans>
        </span>
      </Button>
      {isOpen && (
        <ErrorBoundary onError={handleError}>
          <Suspense fallback={null}>
            <OptionsDialog
              hasCheckpoints={hasCheckpoints}
              hasDemographics={hasDemographics}
              areCheckpointsOn={areCheckpointsOn}
              onCheckpointsChange={onCheckpointsChange}
              onClose={() => setOpen(false)}
            />
          </Suspense>
        </ErrorBoundary>
      )}
    </>
  );
};
