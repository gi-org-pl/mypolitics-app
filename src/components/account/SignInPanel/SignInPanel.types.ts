import type { AuthCardLayout } from "@/components/account/AuthCard/AuthCard.types";
import type {
  FieldIssue,
  IdentityProvider,
  PasswordCredentials,
  SignInError,
} from "@/types/auth";

export type SignInPanelView = {
  kind: "choose";
  waitingFor?: IdentityProvider; // the page is leaving for the provider
  isSigningIn?: boolean; // the sign-in with the password is on its way
  error?: SignInError;
  emailIssue?: FieldIssue; // the API refused the address
  isResending?: boolean; // a new confirmation link is on its way
  sentTo?: string; // a new confirmation link went to this address
};

export interface SignInPanelProps {
  heading: string; // the page's or the action's heading, for the choose view
  description: string; // the page's or the action's line, for the choose view
  view: SignInPanelView;
  termsHref: string;
  privacyHref: string;
  signUpHref: string;
  passwordResetHref: string;
  headingLevel?: 1 | 2;
  cardLayout?: AuthCardLayout;
  headingId?: string;
  descriptionId?: string;
  onClose?: () => void;
  onProviderSelect: (provider: IdentityProvider) => void;
  onPasswordSubmit: (credentials: PasswordCredentials) => void;
  onResend: () => void;
  // The person leaves the card for another page (the registration, a new
  // password): the dialog closes.
  onLeave?: () => void;
}
