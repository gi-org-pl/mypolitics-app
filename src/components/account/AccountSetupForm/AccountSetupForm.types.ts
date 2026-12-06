import type { AuthCardLayout } from "@/components/account/AuthCard/AuthCard.types";
import type { AccountSetup, IdentityProvider } from "@/types/auth";

export interface AccountSetupFormProps {
  provider: IdentityProvider; // named in the privacy promise
  isWaiting?: boolean; // "Gotowe" waits and nothing can be changed
  termsHref: string;
  privacyHref: string;
  headingLevel?: 1 | 2;
  cardLayout?: AuthCardLayout;
  headingId?: string;
  descriptionId?: string;
  onClose?: () => void; // the dialog's close button
  isCloseDisabled?: boolean;
  onSubmit: (setup: AccountSetup) => void;
  onCancel: () => void;
}

// What is still missing when the done button is pressed, in the order of
// the step.
export type AccountSetupIssue = "age-not-declared" | "terms-not-accepted";
