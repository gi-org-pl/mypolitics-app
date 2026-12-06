import { useLingui } from "@lingui/react/macro";
import { useState } from "react";

import { SlideConfirmModal } from "@/components/shared/SlideConfirmModal/SlideConfirmModal";

import { AdminDialogFailure } from "../AdminDialogFailure/AdminDialogFailure";
import { AdminReasonField } from "../AdminReasonField/AdminReasonField";
import { AdminReasonModal } from "../AdminReasonModal/AdminReasonModal";
import {
  ACCOUNT_DIALOG_TEXTS,
  REASON_LABEL,
} from "./AdminAccountDialog.constants";
import type { AdminAccountDialogProps } from "./AdminAccountDialog.types";
import { toAccountDialogFailure } from "./utils/toAccountDialogFailure";

// The dialog of a step on an account, with its reason. Suspending and
// turning two-step sign-in off end every session of the person, so they are
// confirmed on the slide, which waits for the reason and for the answer;
// reinstating has a button. A refusal stays in the dialog, in the panel's
// words. Opened for another step, the parent mounts it anew (a key), so the
// reason starts over.
export const AdminAccountDialog = ({
  step,
  isSending,
  failure,
  onConfirm,
  onCancel,
}: AdminAccountDialogProps) => {
  const { i18n } = useLingui();
  const texts = ACCOUNT_DIALOG_TEXTS[step];
  const [reason, setReason] = useState("");
  const label = i18n._(REASON_LABEL);
  const failureText = failure && i18n._(toAccountDialogFailure(failure));
  const description = texts.description && i18n._(texts.description);

  if (texts.icon)
    return (
      <SlideConfirmModal
        isOpen
        title={i18n._(texts.title)}
        description={description}
        slideLabel={i18n._(texts.confirm)}
        icon={texts.icon}
        isDisabled={isSending || !reason.trim()}
        onConfirm={() => onConfirm(reason)}
        onCancel={onCancel}
      >
        <AdminReasonField
          label={label}
          value={reason}
          onChange={setReason}
          isDisabled={isSending}
        />
        {failureText && <AdminDialogFailure text={failureText} />}
      </SlideConfirmModal>
    );

  return (
    <AdminReasonModal
      isOpen
      title={i18n._(texts.title)}
      description={description}
      label={label}
      reason={reason}
      onReasonChange={setReason}
      confirmLabel={i18n._(texts.confirm)}
      isSending={isSending}
      failure={failureText}
      onConfirm={() => onConfirm(reason)}
      onCancel={onCancel}
    />
  );
};
