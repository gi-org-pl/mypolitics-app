import { Button, Modal } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import {
  TALL_BUTTON_CLASS_NAME,
  TALL_OUTLINED_BUTTON_CLASS_NAME,
} from "@/constants/button";
import {
  INFO_DIALOG_CLASS_NAME,
  INFO_DIALOG_TITLE_CLASS_NAME,
} from "@/constants/dialog";
import { useStableCallback } from "@/utils/function/useStableCallback";
import { ReviewCheck } from "./ReviewCheck/ReviewCheck";
import type { SendForReviewModalProps } from "./SendForReviewModal.types";

// "Wysłać quiz do sprawdzenia?": what the review checks, and that the quiz
// is locked until the decision and can be withdrawn.
export const SendForReviewModal = ({
  isOpen,
  isSending,
  onConfirm,
  onCancel,
}: SendForReviewModalProps) => {
  const { t } = useLingui();
  const close = useStableCallback(onCancel);
  const checks = [
    t`pytania są rzeczowe i nikogo nie obrażają`,
    t`wyniki da się uczciwie policzyć`,
    t`opis i obrazy pasują do tematu`,
  ];

  return (
    <DialogPortal>
      <Modal
        closeLabel={t`Zamknij okno`}
        isOpen={isOpen}
        onClose={close}
        className={INFO_DIALOG_CLASS_NAME}
        title={
          <span className={INFO_DIALOG_TITLE_CLASS_NAME}>
            {t`Wysłać quiz do sprawdzenia?`}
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
              isLoading={isSending}
              disabled={isSending}
              onClick={onConfirm}
              className={TALL_BUTTON_CLASS_NAME}
            >
              {t`Wyślij do sprawdzenia`}
            </Button>
          </div>
        }
      >
        <div className="flex flex-col gap-4 text-sm leading-5 text-gi-primary">
          <p className="text-gi-primary/60">
            <Trans>Zanim quiz trafi do publikacji, sprawdzimy, czy:</Trans>
          </p>
          <ul className="flex flex-col gap-4">
            {checks.map((check) => (
              <ReviewCheck key={check} text={check} />
            ))}
          </ul>
          <p className="text-gi-primary/60">
            <Trans>
              Do czasu decyzji quiz jest zablokowany. Jeśli zechcesz coś
              poprawić, wycofaj go - wróci do szkicu.
            </Trans>
          </p>
        </div>
      </Modal>
    </DialogPortal>
  );
};
