import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { ADMIN_QUIZ_MOVES } from "@/constants/admin";
import {
  TALL_BUTTON_CLASS_NAME,
  TALL_OUTLINED_BUTTON_CLASS_NAME,
} from "@/constants/button";
import type { AdminQuizMove } from "@/types/admin";

import { AdminQuizMissingAddress } from "./AdminQuizMissingAddress/AdminQuizMissingAddress";
import { MOVE_BUTTONS } from "./AdminQuizReviewMoves.constants";
import type { AdminQuizReviewMovesProps } from "./AdminQuizReviewMoves.types";

// The moves the status of the quiz allows, the primary one last. A quiz
// without an address cannot be published: the button is off, and what is
// missing stands under it.
export const AdminQuizReviewMoves = ({
  status,
  onShowAddresses,
  onOpen,
}: AdminQuizReviewMovesProps) => {
  const { i18n } = useLingui();
  const reasonId = useId();
  const moves = ADMIN_QUIZ_MOVES[status];
  const isBlocked = (move: AdminQuizMove) =>
    move === "approve" && onShowAddresses !== undefined;

  if (moves.length === 0) return null;

  return (
    <div className="flex flex-col gap-2 sm:items-end">
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:justify-end">
        {moves.map((move) => (
          <Button
            key={move}
            type={MOVE_BUTTONS[move].type}
            variant="primary"
            disabled={isBlocked(move)}
            aria-describedby={isBlocked(move) ? reasonId : undefined}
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
      </div>
      {onShowAddresses && moves.some(isBlocked) && (
        <AdminQuizMissingAddress id={reasonId} onShow={onShowAddresses} />
      )}
    </div>
  );
};
