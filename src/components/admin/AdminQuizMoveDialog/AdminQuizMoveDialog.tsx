import { useLingui } from "@lingui/react/macro";
import { useState } from "react";

import eyeOffIcon from "@/assets/icons/eye-off.svg";
import { SlideConfirmModal } from "@/components/shared/SlideConfirmModal/SlideConfirmModal";
import { toAdminFailureMessage } from "@/utils/admin/toAdminFailureMessage";

import { AdminDialogFailure } from "../AdminDialogFailure/AdminDialogFailure";
import { AdminReasonField } from "../AdminReasonField/AdminReasonField";
import { AdminReasonModal } from "../AdminReasonModal/AdminReasonModal";
import {
  APPROVE_REASON,
  MOVE_DIALOG_TEXTS,
} from "./AdminQuizMoveDialog.constants";
import type { AdminQuizMoveDialogProps } from "./AdminQuizMoveDialog.types";

// The dialog of a move of the review, with its reason. Approving starts
// with the usual reason; sending back asks for the note the author will
// read. Unpublishing takes a quiz away from its takers, so it is confirmed
// on the slide, which waits for the note. Opened for another move, the
// parent mounts it anew (a key), so the reason starts over.
export const AdminQuizMoveDialog = ({
  move,
  isSending,
  failure,
  onConfirm,
  onCancel,
}: AdminQuizMoveDialogProps) => {
  const { i18n } = useLingui();
  const texts = MOVE_DIALOG_TEXTS[move];
  const [reason, setReason] = useState(() =>
    move === "approve" ? i18n._(APPROVE_REASON) : "",
  );
  const failureText = failure && i18n._(toAdminFailureMessage(failure));

  if (move === "unpublish")
    return (
      <SlideConfirmModal
        isOpen
        title={i18n._(texts.title)}
        description={i18n._(texts.description)}
        slideLabel={i18n._(texts.confirm)}
        icon={eyeOffIcon}
        isDisabled={isSending || !reason.trim()}
        onConfirm={() => onConfirm(reason)}
        onCancel={onCancel}
      >
        <AdminReasonField
          label={i18n._(texts.label)}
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
      description={i18n._(texts.description)}
      label={i18n._(texts.label)}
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
