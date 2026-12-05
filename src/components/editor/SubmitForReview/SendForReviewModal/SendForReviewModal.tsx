import { Button, Modal } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

import checkmarkIcon from "@/assets/icons/checkmark.svg";
import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import {
  TALL_BUTTON_CLASS_NAME,
  TALL_OUTLINED_BUTTON_CLASS_NAME,
} from "@/constants/button";
import {
  INFO_DIALOG_CLASS_NAME,
  INFO_DIALOG_TITLE_CLASS_NAME,
} from "@/constants/dialog";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { SendForReviewModalProps } from "./SendForReviewModal.types";

// "Wysłać quiz do sprawdzenia?": what the review checks, that the quiz is
// locked until the decision and can be withdrawn, and - until accounts
// come - that sending changes the quiz in this browser only.
export const SendForReviewModal = ({
  isOpen,
  isSending,
  onConfirm,
  onCancel,
}: SendForReviewModalProps) => {
  const { t } = useLingui();
  const checks = [
    t`pytania są rzeczowe i nikogo nie obrażają`,
    t`wyniki da się uczciwie policzyć`,
    t`opis i obrazy pasują do tematu`,
  ];

  return (
    <DialogPortal>
      <Modal
        isOpen={isOpen}
        onClose={onCancel}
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
              <li key={check} className="flex items-baseline gap-2">
                <span
                  aria-hidden
                  className={`${ICON_MASK_CLASS_NAME} size-2.5 shrink-0 mask-contain text-gi-green`}
                  style={getIconMaskStyle(checkmarkIcon)}
                />
                {check}
              </li>
            ))}
          </ul>
          <p className="text-gi-primary/60">
            <Trans>
              Do czasu decyzji quiz jest zablokowany. Jeśli zechcesz coś
              poprawić, wycofaj go - wróci do szkicu.
            </Trans>
          </p>
          <p className="text-gi-primary/60">
            <Trans>
              Na razie wysłanie zmienia stan quizu tylko w tej przeglądarce. Do
              sprawdzających quiz trafi, gdy pojawią się konta.
            </Trans>
          </p>
        </div>
      </Modal>
    </DialogPortal>
  );
};
