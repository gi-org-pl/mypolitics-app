import type {
  SignUpIssues,
  SignUpValues,
} from "@/components/account/SignUpForm/SignUpForm.types";
import { ACCOUNT_NAME_MAX_LENGTH, PASSWORD_MAX_LENGTH } from "@/constants/auth";
import { countCharacters } from "@/utils/text/countCharacters";

// The fields the API refused, as the form says them, or nothing when the
// API refused none of the form's fields (the captcha's token, the language):
// the registration then says it failed. The form checks the API's rules
// before sending, so a refusal is about what only the API knows; a name or a
// password is said to be too long or missing by its length.
export const toApiIssues = (
  fields: string[],
  values: Pick<SignUpValues, "name" | "password">,
): SignUpIssues | undefined => {
  const issues: SignUpIssues = {
    name: fields.includes("name")
      ? values.name.trim().length > ACCOUNT_NAME_MAX_LENGTH
        ? "name-too-long"
        : "name-missing"
      : undefined,
    email: fields.includes("email") ? "email-malformed" : undefined,
    password: fields.includes("password")
      ? countCharacters(values.password) > PASSWORD_MAX_LENGTH
        ? "password-too-long"
        : "password-too-short"
      : undefined,
    age: fields.includes("isAtLeast16") || undefined,
  };

  return Object.values(issues).some((issue) => issue !== undefined)
    ? issues
    : undefined;
};
