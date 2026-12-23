import type {
  SignUpIssues,
  SignUpValues,
} from "@/components/account/SignUpForm/SignUpForm.types";
import type { IdentityProvider, SignUpError } from "@/types/auth";

export interface SignUpPanelView {
  waitingFor?: IdentityProvider; // the page is leaving for the provider
  isSubmitting: boolean; // the registration is on its way
  error?: SignUpError;
  apiIssues?: SignUpIssues; // the fields the API refused
  captchaResetKey: number;
}

export interface SignUpPanelProps {
  heading: string;
  description: string;
  view: SignUpPanelView;
  captchaSiteKey?: string;
  termsHref: string;
  privacyHref: string;
  signInHref: string;
  headingLevel?: 1 | 2;
  onProviderSelect: (provider: IdentityProvider) => void;
  onSubmit: (values: SignUpValues) => void;
  onCaptchaUnavailable: () => void;
  onCaptchaReady: () => void;
}
