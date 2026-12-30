import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import pencilIcon from "@/assets/icons/pencil.svg";
import personIcon from "@/assets/icons/person-glyph.svg";
import { TALL_OUTLINED_BUTTON_CLASS_NAME } from "@/constants/button";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { AdminQuizReviewToolsProps } from "./AdminQuizReviewTools.types";

// What an admin does with the quiz beside its moves: sets its author and
// opens it in the editor. A sign tells them from the moves.
export const AdminQuizReviewTools = ({
  canAssignOwner,
  onOpen,
  onOpenInEditor,
  isOpeningInEditor = false,
}: AdminQuizReviewToolsProps) => {
  if (!canAssignOwner && !onOpenInEditor) return null;

  return (
    <div className="flex flex-col gap-2 sm:order-first sm:mr-auto sm:flex-row">
      {canAssignOwner && (
        <Button
          type="outlined"
          variant="primary"
          onClick={() => onOpen("owner")}
          LeftIcon={
            <span
              aria-hidden
              className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
              style={getIconMaskStyle(personIcon)}
            />
          }
          className={`${TALL_OUTLINED_BUTTON_CLASS_NAME} gap-2`}
        >
          <Trans>Ustaw autora</Trans>
        </Button>
      )}
      {onOpenInEditor && (
        <Button
          type="outlined"
          variant="primary"
          isLoading={isOpeningInEditor}
          disabled={isOpeningInEditor}
          onClick={onOpenInEditor}
          LeftIcon={
            <span
              aria-hidden
              className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
              style={getIconMaskStyle(pencilIcon)}
            />
          }
          className={`${TALL_OUTLINED_BUTTON_CLASS_NAME} gap-2`}
        >
          <Trans>Otwórz w edytorze</Trans>
        </Button>
      )}
    </div>
  );
};
