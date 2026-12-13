import { useLingui } from "@lingui/react/macro";
import { useState } from "react";

import { AdminReasonModal } from "@/components/admin/AdminReasonModal/AdminReasonModal";
import {
  OWNER_ASSIGNED_TEXT,
  VERSION_FAILED_TEXT,
  VERSION_FAILURE_TEXTS,
} from "./NewVersionDialog.constants";
import type { NewVersionDialogProps } from "./NewVersionDialog.types";

// The confirmation of a new version: what replacing the published quiz
// does - the admin becomes its owner when it has none; a reviewer publishes
// the version at once, at the quiz's address, anyone else sends it for
// review - and the reason the API records with it, as every step of the
// moderation panel has. A failure stays in the dialog, so it can be tried
// again; when the admin became the owner before it, the dialog says so and
// no longer announces it, and the parent reads the target again.
export const NewVersionDialog = ({
  target,
  onPublish,
  onFailed,
  onClose,
}: NewVersionDialogProps) => {
  const { t, i18n } = useLingui();
  const [reason, setReason] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [failure, setFailure] = useState<string>();
  const [isOwnerAssigned, setIsOwnerAssigned] = useState(false);
  const needsOwner = target.needsOwner && !isOwnerAssigned;

  const confirm = async () => {
    setIsSending(true);
    setFailure(undefined);

    const result = await onPublish(reason.trim()).catch(() => undefined);

    setIsSending(false);

    if (result?.ok) {
      onClose();
      return;
    }

    const ownerAssigned = result?.ownerAssigned === true;
    const why = i18n._(
      (result && VERSION_FAILURE_TEXTS[result.error]) ?? VERSION_FAILED_TEXT,
    );

    if (ownerAssigned) setIsOwnerAssigned(true);
    setFailure(
      ownerAssigned || isOwnerAssigned
        ? `${i18n._(OWNER_ASSIGNED_TEXT)} ${why}`
        : why,
    );
    onFailed?.();
  };

  return (
    <AdminReasonModal
      isOpen
      title={t`Opublikować nową wersję?`}
      description={[
        needsOwner ? t`Zostaniesz autorem tego quizu.` : undefined,
        target.publishes
          ? t`Nowa wersja od razu zastąpi opublikowaną, pod tym samym adresem.`
          : t`Nowa wersja trafi do sprawdzenia. Do tego czasu działa opublikowana.`,
      ]
        .filter(Boolean)
        .join(" ")}
      label={t`Uzasadnienie`}
      reason={reason}
      onReasonChange={setReason}
      confirmLabel={target.publishes ? t`Opublikuj` : t`Wyślij do sprawdzenia`}
      isSending={isSending}
      failure={failure}
      onConfirm={() => void confirm()}
      onCancel={() => {
        if (!isSending) onClose();
      }}
    />
  );
};
