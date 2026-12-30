import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { Link } from "react-router";

import pencilIcon from "@/assets/icons/pencil.svg";
import { COMPACT_BUTTON_CLASS_NAME } from "@/constants/button";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { PATHS } from "@/constants/paths";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { AdminQuizEditorLinkProps } from "./AdminQuizEditorLink.types";

// The way to what the quiz is made of, in the editor's own view: its sign
// alone on a phone, with its words from the tablet up.
export const AdminQuizEditorLink = ({ surveyId }: AdminQuizEditorLinkProps) => {
  const { t } = useLingui();

  return (
    <Button
      asChild
      type="outlined"
      variant="primary"
      className={`${COMPACT_BUTTON_CLASS_NAME} bg-white max-md:w-10 max-md:px-0`}
    >
      <Link to={PATHS.adminQuizEditor(surveyId)} title={t`Otwórz w edytorze`}>
        <span
          aria-hidden="true"
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
          style={getIconMaskStyle(pencilIcon)}
        />
        <span className="max-md:sr-only">{t`Otwórz w edytorze`}</span>
      </Link>
    </Button>
  );
};
