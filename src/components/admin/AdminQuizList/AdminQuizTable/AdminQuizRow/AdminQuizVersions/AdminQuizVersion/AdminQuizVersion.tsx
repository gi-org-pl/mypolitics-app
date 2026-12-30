import { Trans, useLingui } from "@lingui/react/macro";
import { Link } from "react-router";

import arrowIcon from "@/assets/icons/arrow-right.svg";
import { AdminQuizAddress } from "@/components/admin/AdminQuizAddress/AdminQuizAddress";
import { LINK_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { MY_QUIZ_ACTION_CLASS_NAME } from "@/constants/my-quizzes";
import { PATHS } from "@/constants/paths";
import { toNumericDate } from "@/utils/date/toNumericDate";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { AdminQuizStateLabel } from "../../AdminQuizStateLabel/AdminQuizStateLabel";
import { VERSION_CLASS_NAME } from "./AdminQuizVersion.constants";
import type { AdminQuizVersionProps } from "./AdminQuizVersion.types";

// One version of a project: its number, which opens it, the mark of the one
// people take, its title and its address where it has its own, its status and
// when it came.
export const AdminQuizVersion = ({
  version: { id, status, isPublic, slugs, createdAt },
  number,
  isLive,
  otherTitle,
}: AdminQuizVersionProps) => {
  const { i18n } = useLingui();

  return (
    <li className={VERSION_CLASS_NAME}>
      <div className="flex min-w-0 flex-1 flex-col gap-x-4 gap-y-1 md:flex-row md:items-center xl:contents">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-0.5 xl:col-start-[quiz] xl:row-start-1 xl:pl-14">
          <Link
            to={PATHS.adminQuiz(id)}
            data-my-quiz-action
            className={`${MY_QUIZ_ACTION_CLASS_NAME} shrink-0 font-bold text-gi-primary`}
          >
            <Trans>Wersja {number}</Trans>
          </Link>
          {isLive && (
            <span className="shrink-0 rounded-full bg-mp-green/20 px-2 text-xs leading-5 font-bold text-gi-primary">
              <Trans>Aktualna</Trans>
            </span>
          )}
          {otherTitle && (
            <span className="min-w-0 wrap-break-word">{otherTitle}</span>
          )}
          {slugs.length > 0 && <AdminQuizAddress slugs={slugs} size="small" />}
        </div>
        <div className="flex shrink-0 items-center gap-3 md:contents">
          <span className="md:w-44 xl:col-start-[status] xl:row-start-1 xl:w-auto">
            <AdminQuizStateLabel status={status} isPublic={isPublic} />
          </span>
          <span className="shrink-0 tabular-nums xl:col-start-[date] xl:row-start-1 xl:text-right">
            {toNumericDate(createdAt.slice(0, 10), i18n.locale)}
          </span>
        </div>
      </div>
      <span
        aria-hidden="true"
        className={`${LINK_ICON_MASK_CLASS_NAME} size-3.5 text-gi-primary mask-contain xl:hidden`}
        style={getIconMaskStyle(arrowIcon)}
      />
    </li>
  );
};
