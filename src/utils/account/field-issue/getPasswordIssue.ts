import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from "@/constants/auth";
import type { FieldIssue } from "@/types/auth";
import { countCharacters } from "@/utils/text/countCharacters";

// What is wrong with a password typed into an account form, or nothing. A
// password being set has to have the length the API allows; the current one
// only has to be there.
export const getPasswordIssue = (
  password: string,
  isNew: boolean,
): FieldIssue | undefined => {
  if (password === "") return "password-missing";
  if (!isNew) return undefined;

  const length = countCharacters(password);
  if (length < PASSWORD_MIN_LENGTH) return "password-too-short";

  return length > PASSWORD_MAX_LENGTH ? "password-too-long" : undefined;
};
