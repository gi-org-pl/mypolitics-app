import type { FieldIssue } from "@/types/auth";
import { isEmailAddress } from "@/utils/text/isEmailAddress";

// What is wrong with an address typed into an account form, or nothing.
export const getEmailIssue = (email: string): FieldIssue | undefined => {
  if (email.trim() === "") return "email-missing";

  return isEmailAddress(email) ? undefined : "email-malformed";
};
