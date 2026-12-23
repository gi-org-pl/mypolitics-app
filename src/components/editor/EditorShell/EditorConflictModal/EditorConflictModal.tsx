import { Button, Modal } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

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
import { useStableCallback } from "@/utils/function/useStableCallback";
import type { EditorConflictModalProps } from "./EditorConflictModal.types";

// Another tab saved the draft after this one opened it, or another device
// changed the account's copy while this one had changes of its own: this tab
// stops saving until the author either loads the stored draft - the
// account's version after another device - or first keeps this tab's
// version as a file. It cannot be closed any other way - every later edit
// would be lost. A load that could not read the draft says so under the
// text, and can be tried again.
export const EditorConflictModal = ({
  isOpen,
  isFromAccount = false,
  isReloadFailed = false,
  onReload,
  onExport,
}: EditorConflictModalProps) => {
  const { t } = useLingui();
  const close = useStableCallback(onReload);

  return (
    <DialogPortal>
      <Modal
        closeLabel={t`Zamknij okno`}
        isOpen={isOpen}
        isClosable={false}
        isCloseOnOverlayClick={false}
        onClose={close}
        className={INFO_DIALOG_CLASS_NAME}
        title={
          <span className={INFO_DIALOG_TITLE_CLASS_NAME}>
            {isFromAccount
              ? t`Quiz zmienił się na innym urządzeniu`
              : t`Szkic zmienił się w innej karcie`}
          </span>
        }
        actions={
          <div className="flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button
              type="ghost"
              variant="primary"
              onClick={onExport}
              className={QUIET_BUTTON_CLASS_NAME}
            >
              {t`Eksportuj tę wersję`}
            </Button>
            <Button
              type="primary"
              variant="primary"
              onClick={onReload}
              className={TALL_BUTTON_CLASS_NAME}
            >
              {isFromAccount
                ? t`Wczytaj wersję z konta`
                : t`Wczytaj zapisany szkic`}
            </Button>
          </div>
        }
      >
        <p className={INFO_DIALOG_TEXT_CLASS_NAME}>
          {isFromAccount ? (
            <Trans>
              Zmiany z tego urządzenia nie zostały zapisane na koncie. Wczytaj
              wersję z konta albo najpierw wyeksportuj wersję z tego urządzenia,
              żeby jej nie stracić.
            </Trans>
          ) : (
            <Trans>
              Zmiany z tej karty nie zostały zapisane. Wczytaj zapisany szkic
              albo najpierw wyeksportuj wersję z tej karty, żeby jej nie
              stracić.
            </Trans>
          )}
        </p>
        {isReloadFailed && (
          <p role="alert" className="text-sm leading-4.5 font-bold text-gi-red">
            {isFromAccount ? (
              <Trans>
                Nie udało się wczytać wersji z konta - spróbuj za chwilę
              </Trans>
            ) : (
              <Trans>Nie udało się wczytać szkicu - spróbuj za chwilę</Trans>
            )}
          </p>
        )}
      </Modal>
    </DialogPortal>
  );
};
