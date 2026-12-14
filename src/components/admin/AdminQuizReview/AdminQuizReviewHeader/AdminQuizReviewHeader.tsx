import { Button } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import { Link } from "react-router";

import arrowLeftIcon from "@/assets/icons/arrow-left.svg";
import { ADMIN_QUIZ_MOVES } from "@/constants/admin";
import {
  QUIET_BUTTON_CLASS_NAME,
  TALL_BUTTON_CLASS_NAME,
  TALL_OUTLINED_BUTTON_CLASS_NAME,
  WAITING_QUIET_BUTTON_CLASS_NAME,
} from "@/constants/button";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { LINK_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { PATHS } from "@/constants/paths";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { QuizStatusPill } from "../../QuizStatusPill/QuizStatusPill";
import { AdminQuizOwner } from "../AdminQuizOwner/AdminQuizOwner";
import { MOVE_BUTTONS } from "./AdminQuizReviewHeader.constants";
import type { AdminQuizReviewHeaderProps } from "./AdminQuizReviewHeader.types";

// The head of the review: the way back to the list, the title (it wraps),
// the status in the words of the author, for an admin who the author is,
// and the moves the status allows - the primary one last - with setting
// the author and opening the quiz in
// the editor, quiet buttons, apart on the left, for an admin only. On a
// phone the buttons take the full width, one under another, the quiet ones
// at the end.
export const AdminQuizReviewHeader = ({
  title,
  status,
  isPublic,
  canAssignOwner = false,
  onOpen,
  onOpenInEditor,
  isOpeningInEditor = false,
  owner,
}: AdminQuizReviewHeaderProps) => {
  const { t, i18n } = useLingui();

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
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        {ADMIN_QUIZ_MOVES[status].map((move) => (
          <Button
            key={move}
            type={MOVE_BUTTONS[move].type}
            variant="primary"
            onClick={() => onOpen(move)}
            className={
              MOVE_BUTTONS[move].type === "primary"
                ? TALL_BUTTON_CLASS_NAME
                : TALL_OUTLINED_BUTTON_CLASS_NAME
            }
          >
            {i18n._(MOVE_BUTTONS[move].label)}
          </Button>
        ))}
        {(canAssignOwner || onOpenInEditor) && (
          <div className="flex flex-col gap-2 sm:order-first sm:mr-auto sm:flex-row">
            {canAssignOwner && (
              <Button
                type="ghost"
                variant="primary"
                onClick={() => onOpen("owner")}
                className={QUIET_BUTTON_CLASS_NAME}
              >
                {t`Ustaw autora`}
              </Button>
            )}
            {onOpenInEditor && (
              <Button
                type="ghost"
                variant="primary"
                isLoading={isOpeningInEditor}
                disabled={isOpeningInEditor}
                onClick={onOpenInEditor}
                className={`${QUIET_BUTTON_CLASS_NAME} ${WAITING_QUIET_BUTTON_CLASS_NAME}`}
              >
                {t`Otwórz w edytorze`}
              </Button>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
