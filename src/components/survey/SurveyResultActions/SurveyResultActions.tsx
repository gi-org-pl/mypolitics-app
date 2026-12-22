import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import downloadIcon from "@/assets/icons/download.svg";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import {
  ACTION_CLASS_NAME,
  ACTION_ICON_CLASS_NAME,
  SECOND_ACTION_CLASS_NAME,
} from "./SurveyResultActions.constants";
import type { SurveyResultActionsProps } from "./SurveyResultActions.types";

// The two actions of a result that ends a quiz: open it in full, and download
// its short card. They stand in the same place while the result is waited for
// and once it is there; one that has nothing to do yet is a real button that
// is off, so it is read as unavailable and the keyboard skips it. At a narrow
// width they wrap as a pair.
export const SurveyResultActions = ({
  onSeeResults,
  onDownload,
  isDownloading = false,
}: SurveyResultActionsProps) => (
  <div className="flex w-full flex-wrap items-center justify-center gap-4">
    <Button
      type="primary"
      variant="primary"
      disabled={!onSeeResults}
      onClick={onSeeResults}
      className={ACTION_CLASS_NAME}
    >
      <Trans>Zobacz pełne wyniki</Trans>
    </Button>
    <Button
      type="ghost"
      variant="primary"
      disabled={!onDownload}
      isLoading={isDownloading}
      onClick={onDownload}
      LeftIcon={
        <span
          aria-hidden="true"
          className={ACTION_ICON_CLASS_NAME}
          style={getIconMaskStyle(downloadIcon)}
        />
      }
      className={SECOND_ACTION_CLASS_NAME}
    >
      <Trans>Pobierz</Trans>
    </Button>
  </div>
);
