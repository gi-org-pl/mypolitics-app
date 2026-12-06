import type { AuthCardLayout } from "@/components/account/AuthCard/AuthCard.types";
import type { MfaCode } from "@/types/auth";

// The code from the authenticator app, or one of the recovery codes.
export type MfaMethod = "app" | "recovery";

// Why the last code did not sign the person in.
export type MfaCodeError =
  | { kind: "invalid-code"; attemptsLeft: number }
  | { kind: "rate-limited"; retryAfterSeconds?: number }
  | { kind: "failed" };

// What the press found wrong with the typed code.
export type MfaCodeIssue = "app-code-malformed" | "recovery-code-missing";

export interface MfaCodeFormProps {
  method: MfaMethod;
  isSubmitting: boolean;
  error?: MfaCodeError;
  headingLevel?: 1 | 2;
  cardLayout?: AuthCardLayout;
  headingId?: string;
  descriptionId?: string;
  onClose?: () => void; // the dialog's close button
  onSubmit: (code: MfaCode) => void;
  onMethodChange: () => void; // the other kind of code
  onBack: () => void; // back to the sign-in card
}
