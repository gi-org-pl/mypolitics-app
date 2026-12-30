import { Trans, useLingui } from "@lingui/react/macro";
import { Link } from "react-router";

import arrowLeftIcon from "@/assets/icons/arrow-left.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { LINK_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { PATHS } from "@/constants/paths";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { QuizStatusPill } from "../../QuizStatusPill/QuizStatusPill";
import { AdminQuizOwner } from "../AdminQuizOwner/AdminQuizOwner";
import type { AdminQuizReviewHeaderProps } from "./AdminQuizReviewHeader.types";
import { AdminQuizReviewMoves } from "./AdminQuizReviewMoves/AdminQuizReviewMoves";
import { AdminQuizReviewTools } from "./AdminQuizReviewTools/AdminQuizReviewTools";

// The head of the review: the way back to the list, the title (it wraps),
// the status in the words of the author, for an admin who the author is, and
// the buttons: the moves the status allows on the right, the tools of an
// admin apart on the left. On a phone they take the full width, one under
// another, the tools at the end.
export const AdminQuizReviewHeader = ({
  title,
  status,
  isPublic,
  canAssignOwner = false,
  onShowAddresses,
  onOpen,
  onOpenInEditor,
  isOpeningInEditor,
  owner,
}: AdminQuizReviewHeaderProps) => {
  const { t } = useLingui();

  return (
    <header className="flex flex-col gap-4">
      <Link
        to={PATHS.adminQuizzes()}
        className={`flex w-fit items-center gap-2 rounded-lg text-sm leading-5 font-bold ${FOCUS_CLASS_NAME}`}
      >
        <span
          aria-hidden
          className={`${LINK_ICON_MASK_CLASS_NAME} size-4 shrink-0 bg-gi-primary mask-contain`}
          style={getIconMaskStyle(arrowLeftIcon)}
        />
        <Trans>Quizy do sprawdzenia</Trans>
      </Link>
      <div className="flex flex-col items-start gap-2">
        <h2 className="text-xl leading-tight font-bold wrap-break-word md:text-2xl">
          {title ?? t`Quiz bez tytułu`}
        </h2>
        <QuizStatusPill status={status} isPublic={isPublic} />
        {owner && <AdminQuizOwner owner={owner} />}
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-start">
        <AdminQuizReviewMoves
          status={status}
          onShowAddresses={onShowAddresses}
          onOpen={onOpen}
        />
        <AdminQuizReviewTools
          canAssignOwner={canAssignOwner}
          onOpen={onOpen}
          onOpenInEditor={onOpenInEditor}
          isOpeningInEditor={isOpeningInEditor}
        />
      </div>
    </header>
  );
};
