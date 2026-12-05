import { Button, Modal } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import { TALL_OUTLINED_BUTTON_CLASS_NAME } from "@/constants/button";
import {
  INFO_DIALOG_CLASS_NAME,
  INFO_DIALOG_TEXT_CLASS_NAME,
  INFO_DIALOG_TITLE_CLASS_NAME,
} from "@/constants/dialog";
import type { ConfirmDeleteModalProps } from "./ConfirmDeleteModal.types";
import { SlideToDelete } from "./SlideToDelete/SlideToDelete";

// The one way the editor asks before it deletes anything - an axis, an
// orientation, a question, a category, a module, a language: the place's own
// question and its own words about what goes with it or what stays, then
// the slide-to-delete track. There is no delete button: one stray click
// deletes nothing. Cancelling is the outlined button, the close button or
// Escape. On a phone the cancel button takes the card's width.
export const ConfirmDeleteModal = ({
  isOpen,
  title,
  description,
  onConfirm,
  onCancel,
}: ConfirmDeleteModalProps) => {
  const { t } = useLingui();
  const descriptionId = useId();

  return (
    <DialogPortal>
      <Modal
        isOpen={isOpen}
        onClose={onCancel}
        aria-describedby={description ? descriptionId : undefined}
        className={INFO_DIALOG_CLASS_NAME}
        title={<span className={INFO_DIALOG_TITLE_CLASS_NAME}>{title}</span>}
        actions={
          <div className="flex w-full justify-end">
            <Button
              type="outlined"
              variant="primary"
              onClick={onCancel}
              className={`w-full sm:w-auto ${TALL_OUTLINED_BUTTON_CLASS_NAME}`}
            >
              {t`Anuluj`}
            </Button>
          </div>
        }
      >
        <div className="flex flex-col gap-4">
          {description && (
            <div id={descriptionId} className={INFO_DIALOG_TEXT_CLASS_NAME}>
              {description}
            </div>
          )}
          <SlideToDelete key={String(isOpen)} onDelete={onConfirm} />
        </div>
      </Modal>
    </DialogPortal>
  );
};
