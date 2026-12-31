import { Trans } from "@lingui/react/macro";

import downloadIcon from "@/assets/icons/download.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { LINK_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { sendFileDownloaded } from "@/utils/analytics/sendFileDownloaded";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { EduScenariosFileLinkProps } from "./EduScenariosFileLink.types";

// The download of one file of a scenario: the download icon, its name,
// underlined, and its format.
export const EduScenariosFileLink = ({
  fileId,
  url,
  label,
}: EduScenariosFileLinkProps) => (
  <a
    href={url}
    download
    onClick={() => sendFileDownloaded(fileId)}
    className={`flex items-center gap-2 rounded-sm text-base leading-5.5 font-bold underline ${FOCUS_CLASS_NAME}`}
  >
    <span
      aria-hidden="true"
      className={`${LINK_ICON_MASK_CLASS_NAME} h-4 w-3.75 mask-contain`}
      style={getIconMaskStyle(downloadIcon)}
    />
    {label}{" "}
    <span className="font-normal text-gi-dark-gray no-underline">
      <Trans>PDF</Trans>
    </span>
  </a>
);
