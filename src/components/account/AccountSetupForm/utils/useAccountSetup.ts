import { useState } from "react";

import type { AccountSetup } from "@/types/auth";

import type { AccountSetupIssue } from "../AccountSetupForm.types";

const getIssues = (
  isAgeDeclared: boolean,
  hasAcceptedTerms: boolean,
): AccountSetupIssue[] => {
  const issues: AccountSetupIssue[] = [];

  if (!isAgeDeclared) issues.push("age-not-declared");
  if (!hasAcceptedTerms) issues.push("terms-not-accepted");

  return issues;
};

// What the step holds and what is missing. The step never greys the done
// button out: what is missing is shown once that button has been pressed,
// and from then on every change shows it afresh, so a message goes away as
// soon as its item is fixed.
export const useAccountSetup = () => {
  const [isAgeDeclared, setIsAgeDeclared] = useState(false);
  const [hasAcceptedTerms, setHasAcceptedTerms] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const allIssues = getIssues(isAgeDeclared, hasAcceptedTerms);
  const issues = isSubmitted ? allIssues : [];

  return {
    isAgeDeclared,
    hasAcceptedTerms,
    issues,
    setIsAgeDeclared,
    setHasAcceptedTerms,
    // The completed setup, or the issues that stop it.
    submit: (): AccountSetup | AccountSetupIssue[] => {
      setIsSubmitted(true);

      if (allIssues.length > 0) return allIssues;

      return { isAgeDeclared: true, hasAcceptedTerms: true };
    },
  };
};
