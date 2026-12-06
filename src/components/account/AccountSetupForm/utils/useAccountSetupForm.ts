import { type FormEvent, useId } from "react";

import type { AccountSetup } from "@/types/auth";

import type { AccountSetupIssue } from "../AccountSetupForm.types";
import { useAccountSetup } from "./useAccountSetup";

interface AccountSetupFormOptions {
  isWaiting: boolean;
  onSubmit: (setup: AccountSetup) => void;
}

// The step as a form: the identifiers its controls are tied by, and the
// submit that either hands a complete setup out or moves focus to the first
// thing that is missing. A submit while the page is leaving does nothing.
export const useAccountSetupForm = ({
  isWaiting,
  onSubmit,
}: AccountSetupFormOptions) => {
  const setup = useAccountSetup();
  const baseId = useId();
  const ids = {
    age: `${baseId}-age`,
    ageMessage: `${baseId}-age-message`,
    terms: `${baseId}-terms`,
    termsSentence: `${baseId}-terms-sentence`,
    termsMessage: `${baseId}-terms-message`,
  };

  const focusIssue = (issue: AccountSetupIssue) => {
    document
      .getElementById(issue === "age-not-declared" ? ids.age : ids.terms)
      ?.focus();
  };

  const submit = (event?: FormEvent) => {
    event?.preventDefault();
    if (isWaiting) return;

    const result = setup.submit();

    if (Array.isArray(result)) focusIssue(result[0]);
    else onSubmit(result);
  };

  return { ...setup, ids, submit };
};
