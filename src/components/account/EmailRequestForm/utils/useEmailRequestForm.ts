import { type FormEvent, useRef, useState } from "react";
import type { FieldIssue } from "@/types/auth";
import { getEmailIssue } from "@/utils/account/field-issue/getEmailIssue";

interface EmailRequestFormOptions {
  isLocked: boolean; // a request is on its way: a press does nothing
  onSubmit: (email: string) => void;
}

// The address of the form and its press: an address that is not one is
// said under the field and focused; a good one goes out without the spaces
// around it. Typing takes the message away.
export const useEmailRequestForm = ({
  isLocked,
  onSubmit,
}: EmailRequestFormOptions) => {
  const [email, setEmailValue] = useState("");
  const [issue, setIssue] = useState<FieldIssue>();
  const emailRef = useRef<HTMLInputElement>(null);

  const setEmail = (value: string) => {
    setEmailValue(value);
    setIssue(undefined);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isLocked) return;

    const found = getEmailIssue(email);
    setIssue(found);
    if (found) {
      emailRef.current?.focus();
    } else {
      onSubmit(email.trim());
    }
  };

  return { email, issue, emailRef, setEmail, submit };
};
