import { useLingui } from "@lingui/react/macro";
import {
  ACCOUNT_NAME_MAX_LENGTH,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
} from "@/constants/auth";
import type { FieldIssue } from "@/types/auth";

// The sentence under a field of an account form that says what is wrong
// with it; nothing for a field without an issue.
export const useFieldIssueText = () => {
  const { t } = useLingui();
  const texts: Record<FieldIssue, string> = {
    "email-missing": t`Wpisz adres e-mail.`,
    "email-malformed": t`To nie wygląda na adres e-mail.`,
    "password-missing": t`Wpisz hasło.`,
    "password-too-short": t`Hasło musi mieć co najmniej ${PASSWORD_MIN_LENGTH} znaków.`,
    "password-too-long": t`Hasło może mieć najwyżej ${PASSWORD_MAX_LENGTH} znaków.`,
    "name-missing": t`Wpisz imię.`,
    "name-too-long": t`Imię może mieć najwyżej ${ACCOUNT_NAME_MAX_LENGTH} znaki.`,
  };

  return (issue: FieldIssue | undefined): string | undefined =>
    issue ? texts[issue] : undefined;
};
