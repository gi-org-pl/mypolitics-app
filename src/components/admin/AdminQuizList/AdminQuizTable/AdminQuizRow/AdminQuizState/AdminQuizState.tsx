import { Trans } from "@lingui/react/macro";

import clockIcon from "@/assets/icons/clock.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { AdminQuizStateLabel } from "../AdminQuizStateLabel/AdminQuizStateLabel";
import type { AdminQuizStateProps } from "./AdminQuizState.types";
import { usePhoneStateLabel } from "./utils/usePhoneStateLabel";

// Where the quiz stands: its status, and a mark on a project whose new
// version waits for a review while another is live.
export const AdminQuizState = ({
  quiz,
  isStatusShown,
  hasNewVersion,
}: AdminQuizStateProps) => {
  const phoneLabel = usePhoneStateLabel(quiz, hasNewVersion);

  if (!isStatusShown && !hasNewVersion) return null;

  return (
    <div className="flex shrink-0 items-center gap-2 xl:col-start-[status] xl:row-start-1 xl:flex-col xl:items-start xl:gap-1">
      {isStatusShown && (
        <AdminQuizStateLabel
          status={quiz.status}
          isPublic={quiz.isPublic}
          phoneLabel={phoneLabel}
        />
      )}
      {hasNewVersion && (
        <span className="flex h-5 shrink-0 items-center gap-1 rounded-full bg-mp-dark-blue pr-2 pl-1.5 text-xs font-bold whitespace-nowrap text-white">
          <span
            aria-hidden="true"
            className={`${ICON_MASK_CLASS_NAME} size-3 mask-contain forced-colors:bg-[color:CanvasText]`}
            style={getIconMaskStyle(clockIcon)}
          />
          <Trans>Nowa wersja</Trans>
        </span>
      )}
    </div>
  );
};
