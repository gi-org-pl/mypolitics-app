import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import downloadIcon from "@/assets/icons/download.svg";
import { FOCUS_ON_DARK_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

interface ResultsQuizBandDownloadProps {
  isBusy: boolean; // the picture is being made
  onDownload: () => void;
}

// Saves the short results as a picture, from the band over the full result: a
// round button as high as the start beside it, and quieter, an outline on the
// background of the quiz.
export const ResultsQuizBandDownload = ({
  isBusy,
  onDownload,
}: ResultsQuizBandDownloadProps) => {
  const { t } = useLingui();
  const label = t`Pobierz skrócone wyniki jako obrazek`;

  return (
    <Button
      type="outlined"
      variant="primary"
      isIconButton
      htmlType="button"
      aria-label={label}
      title={label}
      isLoading={isBusy}
      onClick={onDownload}
      className={`size-12 shrink-0 border-white/50 bg-transparent text-white hover:border-white hover:bg-white/15 md:size-14 ${FOCUS_ON_DARK_CLASS_NAME}`}
    >
      <span
        aria-hidden="true"
        className={`h-5 w-4.5 mask-contain ${BUTTON_ICON_MASK_CLASS_NAME}`}
        style={getIconMaskStyle(downloadIcon)}
      />
    </Button>
  );
};
