import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import plusIcon from "@/assets/icons/plus.svg";
import trashIcon from "@/assets/icons/trash.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { OrientationFormActionsProps } from "./OrientationFormActions.types";

const BUTTON_CLASS_NAME = `px-4 text-base leading-5 font-bold ${FOCUS_CLASS_NAME}`;

// The footer of the orientation form: "Usuń" at the start for an orientation
// that exists, then "Anuluj" and the main action at the end - "Dodaj
// orientację" with a plus for a new one, "Zapisz" for one being edited.
export const OrientationFormActions = ({
  isNew,
  onDelete,
  onCancel,
  onSubmit,
}: OrientationFormActionsProps) => {
  const { t } = useLingui();

  return (
    <div className="flex w-full items-center gap-2">
      {onDelete && (
        <Button
          type="outlined"
          variant="danger"
          onClick={onDelete}
          className={BUTTON_CLASS_NAME}
          LeftIcon={
            <span
              aria-hidden
              className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
              style={getIconMaskStyle(trashIcon)}
            />
          }
        >
          {t`Usuń`}
        </Button>
      )}
      <span className="flex-1" />
      <Button
        type="outlined"
        variant="primary"
        onClick={onCancel}
        className={BUTTON_CLASS_NAME}
      >
        {t`Anuluj`}
      </Button>
      <Button
        type="primary"
        variant="primary"
        onClick={onSubmit}
        className={BUTTON_CLASS_NAME}
        LeftIcon={
          isNew ? (
            <span
              aria-hidden
              className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain`}
              style={getIconMaskStyle(plusIcon)}
            />
          ) : undefined
        }
      >
        {isNew ? t`Dodaj orientację` : t`Zapisz`}
      </Button>
    </div>
  );
};
