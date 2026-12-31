import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { lazy, Suspense, useState } from "react";

import cogIcon from "@/assets/icons/cog.svg";
import { ErrorBoundary } from "@/components/shared/ErrorBoundary/ErrorBoundary";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import {
  BUTTON_CLASS_NAME,
  BUTTON_ICON_CLASS_NAME,
  ICON_SIZE_CLASS_NAME,
} from "../../SurveyControls.constants";
import type { SurveyOptionsProps } from "./SurveyOptions.types";
import { isOptionsDialogLoadError } from "./utils/isOptionsDialogLoadError";
import { loadOptionsDialog } from "./utils/loadOptionsDialog";

// `lazy` keeps what its download ended with, a failure too, so a failed one
// is replaced by a fresh `lazy` that downloads again.
const createOptionsDialog = () => lazy(loadOptionsDialog);

// The button of the options and their dialog, downloaded when it is first
// opened. When the download fails nothing opens, and the next press downloads
// again. An error inside the dialog goes on to the error screen of the route.
export const SurveyOptions = (options: SurveyOptionsProps) => {
  const { t } = useLingui();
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
        type="outlined"
        variant="primary"
        isIconButton
        aria-label={t`Opcje`}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className={BUTTON_CLASS_NAME}
      >
        <span
          aria-hidden="true"
          className={`${BUTTON_ICON_CLASS_NAME} ${ICON_SIZE_CLASS_NAME}`}
          style={getIconMaskStyle(cogIcon)}
        />
      </Button>
      {isOpen && (
        <ErrorBoundary onError={handleError}>
          <Suspense fallback={null}>
            <OptionsDialog {...options} onClose={() => setOpen(false)} />
          </Suspense>
        </ErrorBoundary>
      )}
    </>
  );
};
