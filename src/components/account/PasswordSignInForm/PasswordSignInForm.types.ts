import type { FieldIssue, PasswordCredentials } from "@/types/auth";

export interface PasswordSignInFormProps {
  isSubmitting: boolean; // the sign-in is on its way
  isDisabled?: boolean; // another sign-in (Google) is on its way
  emailIssue?: FieldIssue; // the API refused the address
  passwordResetHref: string;
  onSubmit: (credentials: PasswordCredentials) => void;
  onLeave?: () => void; // the way to a new password is followed
}

// What the last press found wrong, per field.
export interface PasswordSignInIssues {
  email?: FieldIssue;
  password?: FieldIssue;
}
