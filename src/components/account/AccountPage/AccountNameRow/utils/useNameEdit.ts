import { useLingui } from "@lingui/react/macro";
import { type FormEvent, useEffect, useRef, useState } from "react";

import { getNameIssue } from "@/utils/account/field-issue/getNameIssue";
import { useFieldIssueText } from "@/utils/account/field-issue/useFieldIssueText";
import { useAccountRequestErrorText } from "@/utils/account/request/useAccountRequestErrorText";
import { useAccountUpdate } from "@/utils/account/settings/useAccountUpdate";

// The name of the account edited in its row: the pencil opens a field with
// the name, the tick saves it (checked by the API's rule first), the cross or
// Escape puts it back. What went wrong stays under the field, which takes the
// focus. When the field closes, the focus returns to the pencil.
export const useNameEdit = (name: string) => {
  const { t } = useLingui();
  const update = useAccountUpdate();
  const issueText = useFieldIssueText();
  const failureText = useAccountRequestErrorText(
    t`Nie udało się zapisać imienia. Spróbuj jeszcze raz.`,
  );
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(name);
  const [error, setError] = useState<string>();
  const [isSaving, setIsSaving] = useState(false);
  const pencilRef = useRef<HTMLButtonElement>(null);
  const fieldRef = useRef<HTMLInputElement>(null);
  const wasEditing = useRef(false);

  useEffect(() => {
    if (wasEditing.current && !isEditing) pencilRef.current?.focus();
    wasEditing.current = isEditing;
  }, [isEditing]);

  const start = () => {
    setValue(name);
    setError(undefined);
    setIsEditing(true);
  };

  const cancel = () => {
    if (!isSaving) setIsEditing(false);
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSaving) return;

    const issue = getNameIssue(value);

    if (issue) {
      setError(issueText(issue));
      fieldRef.current?.focus();
      return;
    }

    const trimmed = value.trim();

    if (trimmed === name) {
      setIsEditing(false);
      return;
    }

    setIsSaving(true);
    setError(undefined);
    const outcome = await update({ name: trimmed });
    setIsSaving(false);

    if (outcome.kind === "done" || outcome.kind === "signed-out") {
      setIsEditing(false);
      return;
    }

    setError(
      outcome.kind === "invalid"
        ? t`Tego imienia nie da się zapisać. Zmień je i spróbuj jeszcze raz.`
        : failureText(outcome),
    );
    fieldRef.current?.focus();
  };

  return {
    isEditing,
    value,
    error,
    isSaving,
    pencilRef,
    fieldRef,
    start,
    cancel,
    submit,
    change: (next: string) => {
      setValue(next);
      setError(undefined);
    },
  };
};
