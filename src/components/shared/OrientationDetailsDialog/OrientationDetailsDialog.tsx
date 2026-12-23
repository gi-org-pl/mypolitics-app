import { Modal } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import { INFO_DIALOG_CLASS_NAME } from "@/constants/dialog";
import { useStableCallback } from "@/utils/function/useStableCallback";

import type { OrientationDetailsDialogProps } from "./OrientationDetailsDialog.types";
import { OrientationDetailsDialogActions } from "./OrientationDetailsDialogActions/OrientationDetailsDialogActions";
import { OrientationDetailsDialogBody } from "./OrientationDetailsDialogBody/OrientationDetailsDialogBody";
import { OrientationDetailsDialogTitle } from "./OrientationDetailsDialogTitle/OrientationDetailsDialogTitle";

// The card of an orientation, as the owner's sketch of 2026-12-05 draws it:
// on top the chip of the orientation - its symbol and its name, the title of
// a result module - beside the round close button of the dialog; then its
// description in a box whose foot control unfolds the long description, where
// there is one; and at the foot "Porównaj", where the result can be compared
// with it. An orientation with no description has no box: its card is the
// head and "Porównaj". The texts are the author's, drawn as text. Closing hands the focus
// back to the mark that opened it.
export const OrientationDetailsDialog = ({
  orientation,
  details,
  isOpen,
  onClose,
  onCompare,
}: OrientationDetailsDialogProps) => {
  const { t } = useLingui();
  const close = useStableCallback(onClose);
  const descriptionId = useId();

  return (
    <DialogPortal>
      <Modal
        closeLabel={t`Zamknij okno`}
        isOpen={isOpen}
        onClose={close}
        aria-describedby={details.shortText ? descriptionId : undefined}
        className={INFO_DIALOG_CLASS_NAME}
        title={
          <OrientationDetailsDialogTitle
            orientation={orientation}
            name={details.name}
          />
        }
        actions={
          onCompare && <OrientationDetailsDialogActions onCompare={onCompare} />
        }
      >
        {details.shortText && (
          <OrientationDetailsDialogBody
            descriptionId={descriptionId}
            shortText={details.shortText}
            longText={details.longText}
          />
        )}
      </Modal>
    </DialogPortal>
  );
};
