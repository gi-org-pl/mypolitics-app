import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import pencilIcon from "@/assets/icons/pencil.svg";
import personIcon from "@/assets/icons/person-glyph.svg";
import { TALL_OUTLINED_BUTTON_CLASS_NAME } from "@/constants/button";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { PATHS } from "@/constants/paths";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { AdminQuizReviewToolsProps } from "./AdminQuizReviewTools.types";

// What a moderator does with the quiz beside its moves: reads its content in
// the editor's view and, as an admin, sets its author. A sign tells these
// from the moves.
export const AdminQuizReviewTools = ({
  surveyId,
  canAssignOwner,
  onOpen,
}: AdminQuizReviewToolsProps) => (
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
    <Button
      asChild
      type="outlined"
      variant="primary"
      className={`${TALL_OUTLINED_BUTTON_CLASS_NAME} gap-2`}
    >
      <Link to={PATHS.adminQuizEditor(surveyId)}>
        <span
          aria-hidden
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
          style={getIconMaskStyle(pencilIcon)}
        />
        <Trans>Otwórz w edytorze</Trans>
      </Link>
    </Button>
  </div>
);
