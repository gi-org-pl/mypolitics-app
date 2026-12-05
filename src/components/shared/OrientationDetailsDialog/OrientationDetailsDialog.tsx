import { Modal } from "@gi-org-pl/athena";
import { useId } from "react";

import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import { INFO_DIALOG_CLASS_NAME } from "@/constants/dialog";

import type { OrientationDetailsDialogProps } from "./OrientationDetailsDialog.types";
import { OrientationDetailsDialogActions } from "./OrientationDetailsDialogActions/OrientationDetailsDialogActions";
import { OrientationDetailsDialogBody } from "./OrientationDetailsDialogBody/OrientationDetailsDialogBody";
import { OrientationDetailsDialogTitle } from "./OrientationDetailsDialogTitle/OrientationDetailsDialogTitle";

// The card of an orientation, as the owner's sketch of 2026-12-05 draws it:
// on top the chip of the orientation - its symbol and its name, the title of
// a result module - beside the round close button of the dialog; then its
// description in a box whose foot control unfolds the long description, where
// there is one; and at the foot "Porównaj", where the result can be compared
// with it. The texts are the author's, drawn as text. Closing hands the focus
// back to the mark that opened it.
export const OrientationDetailsDialog = ({
  orientation,
  details,
  isOpen,
  onClose,
  onCompare,
}: OrientationDetailsDialogProps) => {
  const descriptionId = useId();

  return (
    <DialogPortal>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        aria-describedby={descriptionId}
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
        <OrientationDetailsDialogBody
          descriptionId={descriptionId}
          details={details}
        />
      </Modal>
    </DialogPortal>
  );
};
