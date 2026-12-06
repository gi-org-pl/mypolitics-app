import { type FormEvent, useRef, useState } from "react";
import type { FieldIssue } from "@/types/auth";
import { getPasswordIssue } from "@/utils/account/field-issue/getPasswordIssue";

interface NewPasswordFormOptions {
  isLocked: boolean; // the password is being saved: a press does nothing
  onSubmit: (password: string) => void;
}

// The password being set and its press: one outside the API's 12-128 is
// said under the field and focused; typing takes the message away.
export const useNewPasswordForm = ({
  isLocked,
  onSubmit,
}: NewPasswordFormOptions) => {
  const [password, setPasswordValue] = useState("");
  const [issue, setIssue] = useState<FieldIssue>();
  const passwordRef = useRef<HTMLInputElement>(null);

  const setPassword = (value: string) => {
    setPasswordValue(value);
    setIssue(undefined);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isLocked) return;

    const found = getPasswordIssue(password, true);
    setIssue(found);
    if (found) {
      passwordRef.current?.focus();
    } else {
      onSubmit(password);
    }
  };

  return { password, issue, passwordRef, setPassword, submit };
};
