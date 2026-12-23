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

import type { SignOutEverywhereModalProps } from "./SignOutEverywhereModal.types";

// "Wylogować ze wszystkich urządzeń?": every session ends, the one of this
// device too, so the person has to sign in again.
export const SignOutEverywhereModal = ({
  isOpen,
  isBusy,
  error,
  onConfirm,
  onCancel,
}: SignOutEverywhereModalProps) => {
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
            {t`Wylogować ze wszystkich urządzeń?`}
          </span>
        }
        actions={
          <div className="flex w-full flex-wrap justify-end gap-2">
            <Button
              type="outlined"
              variant="primary"
              disabled={isBusy}
              onClick={onCancel}
              className={TALL_OUTLINED_BUTTON_CLASS_NAME}
            >
              {t`Anuluj`}
            </Button>
            <Button
              type="primary"
              variant="primary"
              isLoading={isBusy}
              disabled={isBusy}
              onClick={onConfirm}
              className={TALL_BUTTON_CLASS_NAME}
            >
              {t`Wyloguj wszędzie`}
            </Button>
          </div>
        }
      >
        <div className="flex flex-col gap-3">
          <p className={INFO_DIALOG_TEXT_CLASS_NAME}>
            <Trans>Także z tego. Potem zaloguj się jeszcze raz.</Trans>
          </p>
          {error && (
            <p role="alert" className="text-sm leading-5 text-gi-red">
              {error}
            </p>
          )}
        </div>
      </Modal>
    </DialogPortal>
  );
};
