import { Button } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

import downloadIcon from "@/assets/icons/download.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { FORCED_COLORS_BORDER_CLASS_NAME } from "@/constants/forced-colors";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { sendFileDownloaded } from "@/utils/analytics/sendFileDownloaded";
import { getEduFileLabel } from "@/utils/edu/getEduFileLabel";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { EduGuideDownloadProps } from "./EduGuideDownload.types";

// The guide's download on the dark band: a white pill, as tall as a quiz's
// start, with the guide's format and size after its label and the download
// icon at the end.
export const EduGuideDownload = ({ file }: EduGuideDownloadProps) => {
  const { i18n } = useLingui();
  const size = getEduFileLabel(file, i18n.locale);

  return (
    <Button
      asChild
      type="primary"
      variant="primary"
      className={`h-auto min-h-14 max-w-full flex-wrap justify-center gap-x-2 gap-y-1 bg-white px-4 py-2 text-base leading-none font-bold md:gap-x-3 md:pr-5.5 md:pl-6 md:text-lg text-gi-primary hover:bg-white/90 ${FORCED_COLORS_BORDER_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
    >
      <a href={file.url} download onClick={() => sendFileDownloaded(file.id)}>
        <Trans>Pobierz poradnik</Trans>
        <span className="font-normal">{size}</span>
        <span
          aria-hidden="true"
          className={`${BUTTON_ICON_MASK_CLASS_NAME} h-4 w-3.75 bg-gi-primary mask-contain`}
          style={getIconMaskStyle(downloadIcon)}
        />
      </a>
    </Button>
  );
};
