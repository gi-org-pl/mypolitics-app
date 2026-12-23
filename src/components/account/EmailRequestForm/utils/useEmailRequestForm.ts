import { type FormEvent, useEffect, useRef, useState } from "react";
import type { FieldIssue } from "@/types/auth";
import { getEmailIssue } from "@/utils/account/field-issue/getEmailIssue";

interface EmailRequestFormOptions {
  isLocked: boolean; // a request is on its way: a press does nothing
  emailIssue?: FieldIssue; // the API refused the address
  onSubmit: (email: string) => void;
}

// The address of the form and its press: an address that is not one is
// said under the field and focused, also when only the API finds it; a good
// one goes out without the spaces around it. Typing takes the message away.
export const useEmailRequestForm = ({
  isLocked,
  emailIssue,
  onSubmit,
}: EmailRequestFormOptions) => {
  const [email, setEmailValue] = useState("");
  const [issue, setIssue] = useState<FieldIssue>();
  const emailRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!emailIssue) return;

    setIssue(emailIssue);
    emailRef.current?.focus();
  }, [emailIssue]);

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
