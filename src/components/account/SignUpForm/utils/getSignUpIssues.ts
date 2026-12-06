import { getEmailIssue } from "@/utils/account/field-issue/getEmailIssue";
import { getNameIssue } from "@/utils/account/field-issue/getNameIssue";
import { getPasswordIssue } from "@/utils/account/field-issue/getPasswordIssue";
import type { SignUpIssues } from "../SignUpForm.types";

interface SignUpFields {
  name: string;
  email: string;
  password: string;
  isAgeDeclared: boolean;
  hasAcceptedTerms: boolean;
}

// What stops the registration, by the API's rules: a name of 1-64
// characters, an address, a password of 12-128, and both declarations.
// Nothing when the form can be sent.
export const getSignUpIssues = (fields: SignUpFields): SignUpIssues | null => {
  const issues: SignUpIssues = {
    name: getNameIssue(fields.name),
    email: getEmailIssue(fields.email),
    password: getPasswordIssue(fields.password, true),
    age: !fields.isAgeDeclared || undefined,
    terms: !fields.hasAcceptedTerms || undefined,
  };

  return Object.values(issues).some(Boolean) ? issues : null;
};
