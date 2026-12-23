import { Button, Modal } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import {
  TALL_BUTTON_CLASS_NAME,
  TALL_OUTLINED_BUTTON_CLASS_NAME,
} from "@/constants/button";
import {
  INFO_DIALOG_CLASS_NAME,
  INFO_DIALOG_TEXT_CLASS_NAME,
  INFO_DIALOG_TITLE_CLASS_NAME,
} from "@/constants/dialog";
import { useStableCallback } from "@/utils/function/useStableCallback";

import { AdminDialogFailure } from "../AdminDialogFailure/AdminDialogFailure";
import { AdminReasonField } from "../AdminReasonField/AdminReasonField";
import type { AdminReasonModalProps } from "./AdminReasonModal.types";

// A step of the panel that can be undone, sent with a reason: the question,
// what follows, the field and the primary button, which waits for a reason
// and for the answer. A failure stays in the dialog, announced, so the step
// can be tried again.
export const AdminReasonModal = ({
  isOpen,
  title,
  description,
  label,
  reason,
  onReasonChange,
  confirmLabel,
  isSending,
  failure,
  onConfirm,
  onCancel,
}: AdminReasonModalProps) => {
  const { t } = useLingui();
  const close = useStableCallback(onCancel);
  const descriptionId = useId();

  return (
    <DialogPortal>
      <Modal
        closeLabel={t`Zamknij okno`}
        isOpen={isOpen}
        onClose={close}
        aria-describedby={description ? descriptionId : undefined}
        className={INFO_DIALOG_CLASS_NAME}
        title={<span className={INFO_DIALOG_TITLE_CLASS_NAME}>{title}</span>}
        actions={
          <div className="flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button
              type="outlined"
              variant="primary"
              onClick={onCancel}
              disabled={isSending}
              className={TALL_OUTLINED_BUTTON_CLASS_NAME}
            >
              {t`Anuluj`}
            </Button>
            <Button
              type="primary"
              variant="primary"
              isLoading={isSending}
              disabled={isSending || !reason.trim()}
              onClick={onConfirm}
              className={TALL_BUTTON_CLASS_NAME}
            >
              {confirmLabel}
            </Button>
          </div>
        }
      >
        <div className="flex flex-col gap-4">
          {description && (
            <p id={descriptionId} className={INFO_DIALOG_TEXT_CLASS_NAME}>
              {description}
            </p>
          )}
          <AdminReasonField
            label={label}
            value={reason}
            onChange={onReasonChange}
            isDisabled={isSending}
          />
          {failure && <AdminDialogFailure text={failure} />}
        </div>
      </Modal>
    </DialogPortal>
  );
};
