import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { TALL_BUTTON_CLASS_NAME } from "@/constants/button";

import type { OrientationDetailsDialogActionsProps } from "../OrientationDetailsDialog.types";

// The actions of the card: "Porównaj" as the main one where the result can be
// compared with the orientation, and "Zamknij" - quiet next to it, the main
// one alone.
export const OrientationDetailsDialogActions = ({
  onClose,
  onCompare,
}: OrientationDetailsDialogActionsProps) => {
  const { t } = useLingui();

  return (
    <div className="flex w-full flex-col gap-2">
      {onCompare && (
        <Button
          type="primary"
          variant="primary"
          onClick={onCompare}
          className={TALL_BUTTON_CLASS_NAME}
        >
          {t`Porównaj`}
        </Button>
      )}
      <Button
        type={onCompare ? "ghost" : "primary"}
        variant="primary"
        onClick={onClose}
        className={TALL_BUTTON_CLASS_NAME}
      >
        {t`Zamknij`}
      </Button>
    </div>
  );
};
