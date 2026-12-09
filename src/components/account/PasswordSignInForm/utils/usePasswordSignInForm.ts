import { type FormEvent, useRef, useState } from "react";
import type { PasswordCredentials } from "@/types/auth";
import { getEmailIssue } from "@/utils/account/field-issue/getEmailIssue";
import { getPasswordIssue } from "@/utils/account/field-issue/getPasswordIssue";
import type { PasswordSignInIssues } from "../PasswordSignInForm.types";

interface PasswordSignInFormOptions {
  isLocked: boolean; // a sign-in is on its way: a press does nothing
  onSubmit: (credentials: PasswordCredentials) => void;
}

// The fields of the sign-in form and its press: what is wrong is found on
// the press, shown under each field and focused (the first one); typing into
// a field takes its message away. A press with nothing wrong hands the
// address, without the spaces around it, and the password out.
export const usePasswordSignInForm = ({
  isLocked,
  onSubmit,
}: PasswordSignInFormOptions) => {
  const [email, setEmailValue] = useState("");
  const [password, setPasswordValue] = useState("");
  const [issues, setIssues] = useState<PasswordSignInIssues>({});
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const setEmail = (value: string) => {
    setEmailValue(value);
    setIssues((current) => ({ ...current, email: undefined }));
  };
  const setPassword = (value: string) => {
    setPasswordValue(value);
    setIssues((current) => ({ ...current, password: undefined }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isLocked) return;

    const found: PasswordSignInIssues = {
      email: getEmailIssue(email),
      password: getPasswordIssue(password, false),
    };
    setIssues(found);

    if (found.email) {
      emailRef.current?.focus();
    } else if (found.password) {
      passwordRef.current?.focus();
    } else {
      onSubmit({ email: email.trim(), password });
    }
  };

  return {
    email,
    password,
    issues,
    emailRef,
    passwordRef,
    setEmail,
    setPassword,
    submit,
  };
};
