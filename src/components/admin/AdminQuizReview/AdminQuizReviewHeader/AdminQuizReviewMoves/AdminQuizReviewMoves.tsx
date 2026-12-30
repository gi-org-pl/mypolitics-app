import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { ActionMenu } from "@/components/shared/ActionMenu/ActionMenu";
import { ADMIN_QUIZ_MOVES } from "@/constants/admin";
import { COMPACT_BUTTON_CLASS_NAME } from "@/constants/button";
import { PHONE_MEDIA_QUERY } from "@/constants/layout";
import type { AdminQuizMove } from "@/types/admin";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";

import { AdminQuizMissingAddress } from "./AdminQuizMissingAddress/AdminQuizMissingAddress";
import { MOVE_BUTTONS } from "./AdminQuizReviewMoves.constants";
import type { AdminQuizReviewMovesProps } from "./AdminQuizReviewMoves.types";

// The moves the status of the quiz allows, the primary one last. On a phone
// the ones beside it go into a menu, so they fit one row. A quiz without an
// address cannot be published: the button is off, and what is missing stands
// under it.
export const AdminQuizReviewMoves = ({
  status,
  onShowAddresses,
  onOpen,
}: AdminQuizReviewMovesProps) => {
  const { t, i18n } = useLingui();
  const reasonId = useId();
  const isPhone = useMediaQuery(PHONE_MEDIA_QUERY);
  const moves = ADMIN_QUIZ_MOVES[status];
  const isInMenu = (move: AdminQuizMove) =>
    isPhone && moves.length > 2 && MOVE_BUTTONS[move].type === "outlined";
  const isBlocked = (move: AdminQuizMove) =>
    move === "approve" && onShowAddresses !== undefined;
  const menuItems = moves.filter(isInMenu).map((move) => ({
    key: move,
    icon: MOVE_BUTTONS[move].icon,
    label: i18n._(MOVE_BUTTONS[move].label),
    isDanger: MOVE_BUTTONS[move].isDanger,
    onSelect: () => onOpen(move),
  }));

  if (moves.length === 0) return null;

  return (
    <div className="flex shrink-0 flex-col gap-2 md:ml-auto md:items-end">
      <div className="flex gap-2">
        {moves
          .filter((move) => !isInMenu(move))
          .map((move) => (
            <Button
              key={move}
              type={MOVE_BUTTONS[move].type}
              variant="primary"
              disabled={isBlocked(move)}
              aria-describedby={isBlocked(move) ? reasonId : undefined}
              onClick={() => onOpen(move)}
              className={`${COMPACT_BUTTON_CLASS_NAME} max-md:flex-1 ${MOVE_BUTTONS[move].type === "outlined" ? "bg-white" : ""}`}
            >
              {i18n._(MOVE_BUTTONS[move].label)}
            </Button>
          ))}
        {menuItems.length > 0 && (
          <ActionMenu title={t`Decyzja`} items={menuItems} layout="sheet" />
        )}
      </div>
      {onShowAddresses && moves.some(isBlocked) && (
        <AdminQuizMissingAddress id={reasonId} onShow={onShowAddresses} />
      )}
    </div>
  );
};
