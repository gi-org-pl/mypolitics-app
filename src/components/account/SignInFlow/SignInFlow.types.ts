import type { AuthCardLayout } from "@/components/account/AuthCard/AuthCard.types";
import type { IdentityProvider, SignInError } from "@/types/auth";

export interface SignInFlowProps {
  heading: string; // the page's or the dialog's
  description: string;
  // The page to come back to after a provider that leaves the page.
  returnTo: string;
  // Why the last sign-in did not work, shown until the next press.
  error?: SignInError;
  headingLevel?: 1 | 2;
  cardLayout?: AuthCardLayout;
  headingId?: string;
  descriptionId?: string;
  onClose?: () => void; // the dialog's close button
  // True once the page is leaving for the provider: a dialog stays open
  // until the browser has gone.
  onBusyChange?: (isBusy: boolean) => void;
}

// The card before a provider is chosen, and while the page leaves for it.
export interface SignInFlowState {
  waitingFor?: IdentityProvider;
}

export interface SignInFlowActions {
  chooseProvider: (provider: IdentityProvider) => void;
}
