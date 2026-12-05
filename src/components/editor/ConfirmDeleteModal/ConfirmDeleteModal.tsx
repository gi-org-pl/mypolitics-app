import { Button, Modal } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import {
  QUIET_BUTTON_CLASS_NAME,
  TALL_BUTTON_CLASS_NAME,
} from "@/constants/button";
import {
  INFO_DIALOG_CLASS_NAME,
  INFO_DIALOG_TEXT_CLASS_NAME,
  INFO_DIALOG_TITLE_CLASS_NAME,
} from "@/constants/dialog";

import type { ConfirmDeleteModalProps } from "./ConfirmDeleteModal.types";

// The one way the editor asks before it deletes anything - an axis, an
// orientation, a question, a category, a module: what goes, where it is
// used, then "Anuluj" and a plain "Usuń". On a phone the actions stack, the
// main one on top. Closing it is cancelling.
export const ConfirmDeleteModal = ({
  isOpen,
  title,
  consequences = [],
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
        aria-describedby={consequences.length > 0 ? descriptionId : undefined}
        className={INFO_DIALOG_CLASS_NAME}
        title={<span className={INFO_DIALOG_TITLE_CLASS_NAME}>{title}</span>}
        actions={
          <div className="flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button
              type="ghost"
              variant="primary"
              onClick={onCancel}
              className={QUIET_BUTTON_CLASS_NAME}
            >
              {t`Anuluj`}
            </Button>
            <Button
              type="primary"
              variant="danger"
              onClick={onConfirm}
              className={TALL_BUTTON_CLASS_NAME}
            >
              {t`Usuń`}
            </Button>
          </div>
        }
      >
        {consequences.length > 0 && (
          <div
            id={descriptionId}
            className={`flex flex-col gap-2 ${INFO_DIALOG_TEXT_CLASS_NAME}`}
          >
            <p>
              <Trans>Usunie się też z:</Trans>
            </p>
            <ul className="list-disc ps-5">
              {consequences.map((consequence, index) => (
                // Two places can share a name; the list never changes order
                // while the modal is open.
                <li key={`${index}-${consequence}`}>{consequence}</li>
              ))}
            </ul>
          </div>
        )}
      </Modal>
    </DialogPortal>
  );
};
