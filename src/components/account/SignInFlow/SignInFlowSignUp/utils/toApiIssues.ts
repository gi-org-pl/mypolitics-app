import type { SignUpIssues } from "@/components/account/SignUpForm/SignUpForm.types";

// The fields the API refused, as the form says them. The form checks the
// API's rules before sending, so a refusal is about what only the API knows
// (an address it does not take, a name it does not like): the field is said
// to be wrong in the plainest words there are.
export const toApiIssues = (fields: string[]): SignUpIssues => ({
  name: fields.includes("name") ? "name-missing" : undefined,
  email: fields.includes("email") ? "email-malformed" : undefined,
  password: fields.includes("password") ? "password-too-short" : undefined,
  age: fields.includes("isAtLeast16") || undefined,
});
