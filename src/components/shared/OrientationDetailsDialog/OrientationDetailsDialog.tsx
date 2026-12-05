import { Modal } from "@gi-org-pl/athena";
import { useId } from "react";

import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import { INFO_DIALOG_CLASS_NAME } from "@/constants/dialog";

import type { OrientationDetailsDialogProps } from "./OrientationDetailsDialog.types";
import { OrientationDetailsDialogActions } from "./OrientationDetailsDialogActions/OrientationDetailsDialogActions";
import { OrientationDetailsDialogBody } from "./OrientationDetailsDialogBody/OrientationDetailsDialogBody";
import { OrientationDetailsDialogTitle } from "./OrientationDetailsDialogTitle/OrientationDetailsDialogTitle";

// The card of an orientation, in the dialog a module explains itself in: a
// tinted block in the colour of the orientation with its mark, its kind and its
// name, then its slogan, its description and its web page. The texts are
// written by a quiz author, so they are drawn as text and never as markup;
// the line breaks of the description are kept. The dialog is named by the
// name alone; its kind is read with its description. Where the result can be
// compared with the orientation, the card offers it as its main action.
// Closing hands the focus back to the mark that opened it.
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
          <OrientationDetailsDialogActions
            onClose={onClose}
            onCompare={onCompare}
          />
        }
      >
        <OrientationDetailsDialogBody
          descriptionId={descriptionId}
          type={orientation.type}
          details={details}
        />
      </Modal>
    </DialogPortal>
  );
};
