import type { AuthCardLayout } from "@/components/account/AuthCard/AuthCard.types";
import type {
  MfaCodeError,
  MfaMethod,
} from "@/components/account/MfaCodeForm/MfaCodeForm.types";
import type {
  AccountSetup,
  FieldIssue,
  IdentityProvider,
  SignInError,
} from "@/types/auth";

export interface SignInFlowProps {
  heading: string; // the page's or the dialog's
  description: string;
  // The page to come back to after a provider that leaves the page.
  returnTo: string;
  // The registration page shows the registration card instead of the
  // sign-in card; Google and its step are the same.
  mode?: "sign-in" | "sign-up";
  // Why the last sign-in did not work, shown until the next press.
  error?: SignInError;
  // The API asked for the declarations of a new account: open on the step.
  isSetupAsked?: boolean;
  headingLevel?: 1 | 2;
  cardLayout?: AuthCardLayout;
  headingId?: string;
  descriptionId?: string;
  onClose?: () => void; // the dialog's close button
  // True once the page is leaving for the provider: a dialog stays open
  // until the browser has gone.
  onBusyChange?: (isBusy: boolean) => void;
}

// The card before a provider is chosen, and while the page leaves for it;
// the step of a first sign-in, and while the page leaves with it.
export type SignInFlowState =
  | { step: "choose"; waitingFor?: IdentityProvider }
  | { step: "setup"; isWaiting: boolean };

export interface SignInFlowActions {
  chooseProvider: (provider: IdentityProvider) => void;
  completeSetup: (setup: AccountSetup) => void;
  cancelSetup: () => void;
}

// The sign-in with a password: the form on the card - sending, asking for a
// new confirmation link, and what the last try ended in - or the code step
// of an account with two-step sign-in.
export type PasswordSignInState =
  | {
      step: "form";
      isSubmitting: boolean;
      isResending: boolean;
      hasTried: boolean; // the card shows this error, not the page's
      error?: SignInError;
      emailIssue?: FieldIssue; // the API refused the address
      sentTo?: string; // a new confirmation link went to this address
    }
  | {
      step: "mfa";
      challenge: string;
      method: MfaMethod;
      isSubmitting: boolean;
      wrongCodes: number;
      error?: MfaCodeError;
    };
