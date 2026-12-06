import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import pencilIcon from "@/assets/icons/pencil.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { EditAxesButtonProps } from "./EditAxesButton.types";

// The button that edits the axes a module shows (one or several): an outlined
// pill with a pencil that opens the drawer with the axes the module shows, as
// Podstawy edits them.
export const EditAxesButton = ({ isSingle, onClick }: EditAxesButtonProps) => {
  const { t } = useLingui();

  return (
    <Button
      type="outlined"
      variant="primary"
      onClick={onClick}
      className={`h-10 self-start px-4 text-base leading-5 font-bold ${FOCUS_CLASS_NAME}`}
      LeftIcon={
        <span
          aria-hidden
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain`}
          style={getIconMaskStyle(pencilIcon)}
        />
      }
    >
      {isSingle ? t`Edytuj oś` : t`Edytuj osie`}
    </Button>
  );
};
