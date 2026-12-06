import { ACCOUNT_NAME_MAX_LENGTH } from "@/constants/auth";
import type { FieldIssue } from "@/types/auth";

// What is wrong with a name typed into an account form, by the API's rule
// (1-64 characters, spaces around it not counted), or nothing.
export const getNameIssue = (name: string): FieldIssue | undefined => {
  const trimmed = name.trim();

  if (trimmed === "") return "name-missing";

  return trimmed.length > ACCOUNT_NAME_MAX_LENGTH ? "name-too-long" : undefined;
};
