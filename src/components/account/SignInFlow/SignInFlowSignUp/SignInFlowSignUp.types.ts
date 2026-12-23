import type { SignUpIssues } from "@/components/account/SignUpForm/SignUpForm.types";
import type { IdentityProvider, SignUpError } from "@/types/auth";

export interface SignInFlowSignUpProps {
  heading: string;
  description: string;
  signInHref: string;
  waitingFor?: IdentityProvider;
  headingLevel?: 1 | 2;
  onProviderSelect: (provider: IdentityProvider) => void;
}

// The registration form and what its last press ended in, or the card that
// says where the confirmation link went.
export type RegistrationState =
  | {
      step: "form";
      isSubmitting: boolean;
      error?: SignUpError;
      isWidgetError?: boolean; // the error came from the captcha widget, not the API
      apiIssues?: SignUpIssues;
      captchaResetKey: number;
    }
  | {
      step: "sent";
      email: string;
      isResending: boolean;
      resend?: "sent" | "rate-limited" | "failed"; // the last "send again"
      retryAfterSeconds?: number;
    };
