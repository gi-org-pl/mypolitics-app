import { Button, Input, Modal } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import searchIcon from "@/assets/icons/search.svg";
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
import { toAdminFailureMessage } from "@/utils/admin/toAdminFailureMessage";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { AdminDialogFailure } from "../AdminDialogFailure/AdminDialogFailure";
import { AdminReasonField } from "../AdminReasonField/AdminReasonField";
import type { AdminOwnerDialogProps } from "./AdminOwnerDialog.types";
import { AdminOwnerResults } from "./AdminOwnerResults/AdminOwnerResults";
import { useOwnerForm } from "./utils/useOwnerForm";

// "Przypisz autora": the active accounts found by e-mail or name, one of
// them chosen, and the reason. The button waits for both and for the
// answer. The API tells nobody about the change, so the dialog promises
// nothing.
export const AdminOwnerDialog = ({
  isSending,
  failure,
  onConfirm,
  onCancel,
  searchAccounts,
}: AdminOwnerDialogProps) => {
  const { t, i18n } = useLingui();
  const form = useOwnerForm(searchAccounts);
  const canConfirm = Boolean(form.selectedId && form.reason.trim());

  return (
    <DialogPortal>
      <Modal
        isOpen
        onClose={onCancel}
        className={INFO_DIALOG_CLASS_NAME}
        title={
          <span className={INFO_DIALOG_TITLE_CLASS_NAME}>
            {t`Przypisz autora`}
          </span>
        }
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
              disabled={isSending || !canConfirm}
              onClick={() =>
                form.selectedId && onConfirm(form.selectedId, form.reason)
              }
              className={TALL_BUTTON_CLASS_NAME}
            >
              {t`Przypisz`}
            </Button>
          </div>
        }
      >
        <div className="flex flex-col gap-4">
          <Input
            type="search"
            aria-label={t`Szukaj po e-mailu lub imieniu`}
            placeholder={t`Szukaj po e-mailu lub imieniu`}
            value={form.search}
            onChange={form.setSearch}
            LeftIcon={
              <span
                aria-hidden
                className={`${ICON_MASK_CLASS_NAME} size-4 bg-gi-primary/60 mask-contain`}
                style={getIconMaskStyle(searchIcon)}
              />
            }
          />
          <AdminOwnerResults
            results={form.results}
            selectedId={form.selectedId}
            onSelect={form.select}
          />
          <AdminReasonField
            label={t`Powód`}
            value={form.reason}
            onChange={form.setReason}
            isDisabled={isSending}
          />
          {failure && (
            <AdminDialogFailure text={i18n._(toAdminFailureMessage(failure))} />
          )}
        </div>
      </Modal>
    </DialogPortal>
  );
};
