import type { AccountRequestFailure, FieldIssue } from "@/types/auth";

export interface PasswordResetFlowProps {
  token?: string; // the token of the e-mail link; without one, a link is asked for
}

// The page of a new password: the address to send the link to (also when
// the link no longer works), where the link went, the new password, and
// the password changed.
export type PasswordResetState =
  | {
      step: "request";
      isExpired: boolean; // came from a link that no longer works
      isSubmitting: boolean;
      failure?: AccountRequestFailure;
      emailIssue?: FieldIssue; // the API refused the address
    }
  | {
      step: "sent";
      email: string;
      isResending: boolean;
      resend?: "sent" | "rate-limited" | "failed";
      retryAfterSeconds?: number;
    }
  | { step: "password"; isSubmitting: boolean; failure?: AccountRequestFailure }
  | { step: "done" };
