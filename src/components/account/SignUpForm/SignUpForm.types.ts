import type { FieldIssue } from "@/types/auth";

// What the form hands out: the fields as the API takes them. The two
// declarations are known to be given once it is handed out.
export interface SignUpValues {
  name: string;
  email: string;
  password: string;
  captchaToken?: string;
}

// What is wrong, per field: found by the press, or refused by the API.
export interface SignUpIssues {
  name?: FieldIssue;
  email?: FieldIssue;
  password?: FieldIssue;
  age?: boolean; // the age is not declared
  terms?: boolean; // the terms are not accepted
}

export interface SignUpFormProps {
  isSubmitting: boolean;
  isDisabled?: boolean; // Google is waited for
  captchaSiteKey?: string; // no key: no widget, no token
  captchaResetKey: number; // a new value asks the widget for a new token
  apiIssues?: SignUpIssues; // the fields the API refused
  termsHref: string;
  privacyHref: string;
  onSubmit: (values: SignUpValues) => void;
  onCaptchaUnavailable: () => void;
  onCaptchaReady: () => void; // the widget gave a token
}
