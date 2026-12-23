import { Button, Modal } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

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
import type { WithdrawReviewModalProps } from "./WithdrawReviewModal.types";

// "Wycofać quiz ze sprawdzania?": the quiz goes back to a draft that can be
// edited, and has to be sent again to be published.
export const WithdrawReviewModal = ({
  isOpen,
  isWithdrawing,
  onConfirm,
  onCancel,
}: WithdrawReviewModalProps) => {
  const { t } = useLingui();
  const close = useStableCallback(onCancel);

  return (
    <DialogPortal>
      <Modal
        closeLabel={t`Zamknij okno`}
        isOpen={isOpen}
        onClose={close}
        className={INFO_DIALOG_CLASS_NAME}
        title={
          <span className={INFO_DIALOG_TITLE_CLASS_NAME}>
            {t`Wycofać quiz ze sprawdzania?`}
          </span>
        }
        actions={
          <div className="flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button
              type="outlined"
              variant="primary"
              onClick={onCancel}
              className={TALL_OUTLINED_BUTTON_CLASS_NAME}
            >
              {t`Anuluj`}
            </Button>
            <Button
              type="primary"
              variant="primary"
              isLoading={isWithdrawing}
              disabled={isWithdrawing}
              onClick={onConfirm}
              className={TALL_BUTTON_CLASS_NAME}
            >
              {t`Wycofaj`}
            </Button>
          </div>
        }
      >
        <p className={INFO_DIALOG_TEXT_CLASS_NAME}>
          <Trans>
            Quiz wróci do szkicu i znów będzie można go edytować. Do publikacji
            trzeba go wysłać ponownie.
          </Trans>
        </p>
      </Modal>
    </DialogPortal>
  );
};
