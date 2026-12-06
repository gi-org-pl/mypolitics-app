import { Trans, useLingui } from "@lingui/react/macro";

import deviceIcon from "@/assets/icons/device.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { MY_QUIZ_STATUS_LOOK } from "@/constants/my-quizzes";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { MyQuizStatusProps } from "./MyQuizStatus.types";

const ICON_CLASS_NAME = `${ICON_MASK_CLASS_NAME} size-3.5 mask-contain forced-colors:bg-[color:CanvasText]`;

// The status of a quiz of the author's list in its own colour, and the mark
// of a draft kept in this browser only. On a card: a white pill and, beside
// it, an outlined "Na tym urządzeniu"; in a phone's row: one line of text
// with the device as an icon that names itself.
export const MyQuizStatus = ({
  status,
  isOnDevice,
  layout,
}: MyQuizStatusProps) => {
  const { t, i18n } = useLingui();
  const look = MY_QUIZ_STATUS_LOOK[status];
  const icon = (
    <span
      aria-hidden="true"
      className={`${ICON_CLASS_NAME} ${look.colorClassName}`}
      style={getIconMaskStyle(look.icon)}
    />
  );

  if (layout === "row") {
    return (
      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm leading-4.5 font-medium text-gi-dark-gray">
        <span className="inline-flex items-center gap-1.5">
          {icon}
          {i18n._(look.label)}
        </span>
        {isOnDevice && (
          <span
            role="img"
            aria-label={t`Na tym urządzeniu`}
            className={ICON_CLASS_NAME}
            style={getIconMaskStyle(deviceIcon)}
          />
        )}
      </p>
    );
  }

  return (
    <p className="flex min-w-0 flex-wrap items-center gap-2">
      <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-white pr-2.5 pl-2 text-[13px] leading-4 font-bold whitespace-nowrap text-gi-primary forced-colors:border">
        {icon}
        {i18n._(look.label)}
      </span>
      {isOnDevice && (
        <span className="inline-flex h-7 items-center gap-1.5 rounded-full border border-white/30 px-2.5 text-[13px] leading-4 font-medium whitespace-nowrap text-white">
          <span
            aria-hidden="true"
            className={ICON_CLASS_NAME}
            style={getIconMaskStyle(deviceIcon)}
          />
          <Trans>Na tym urządzeniu</Trans>
        </span>
      )}
    </p>
  );
};
