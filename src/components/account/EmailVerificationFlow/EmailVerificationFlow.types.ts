import type { AccountRequestFailure, FieldIssue } from "@/types/auth";

export interface EmailVerificationFlowProps {
  token?: string; // the token of the e-mail link; without one, a new link is asked for
}

// The page of the confirmation link: the password to set, the address
// confirmed, the link that no longer works with the form for a new one, and
// where the new one went.
export type EmailVerificationState =
  | { step: "password"; isSubmitting: boolean; failure?: AccountRequestFailure }
  | { step: "done" }
  | {
      step: "expired";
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
    };
