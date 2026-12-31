import { useLingui } from "@lingui/react";

import downloadIcon from "@/assets/icons/download.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { LINK_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { sendFileDownloaded } from "@/utils/analytics/sendFileDownloaded";
import { formatFileSize } from "@/utils/number/formatFileSize";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { DownloadListRowProps } from "./DownloadListRow.types";

// One file between hairlines: its name, its format and size beside it from
// the tablet up (under it on a phone), and the download icon at the end.
// The row is one link that downloads the file.
export const DownloadListRow = ({ file }: DownloadListRowProps) => {
  const { i18n } = useLingui();
  const size =
    file.sizeBytes === undefined
      ? ""
      : `, ${formatFileSize(file.sizeBytes, i18n.locale)}`;

  return (
    <li className="border-b border-gi-primary/10">
      <a
        href={file.url}
        download
        onClick={() => sendFileDownloaded(file.id)}
        className={`flex items-center justify-between gap-4 py-4 text-gi-primary hover:bg-gi-light-gray/60 md:px-2 ${FOCUS_CLASS_NAME}`}
      >
        <span className="flex min-w-0 flex-col gap-0.5 md:flex-row md:items-baseline md:gap-3">
          <span className="text-base leading-5.5 font-bold">
            {i18n._(file.name)}
          </span>
          <span className="text-sm leading-5 text-gi-dark-gray">
            {file.format}
            {size}
          </span>
        </span>
        <span
          aria-hidden="true"
          className={`${LINK_ICON_MASK_CLASS_NAME} h-4 w-3.75 shrink-0 mask-contain`}
          style={getIconMaskStyle(downloadIcon)}
        />
      </a>
    </li>
  );
};
