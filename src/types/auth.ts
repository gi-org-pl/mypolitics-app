import type { MessageDescriptor } from "@lingui/core";

import type { AUTH_INTENTS } from "@/constants/auth";

// A company a person signs in with. The API has Google only; the order of
// the sign-in buttons is the order of AUTH_PROVIDERS.
export type IdentityProvider = "google";

// Why the last sign-in did not work, as the sign-in card says it. A Google
// sign-in that failed comes back to the sign-in page with a code of the API
// (readSignInError).
export type SignInError =
  | { kind: "cancelled"; provider: IdentityProvider } // the person stopped it at the provider
  | { kind: "provider-failed"; provider: IdentityProvider }
  | { kind: "address-unverified"; provider: IdentityProvider } // the provider vouches for no address
  | { kind: "account-mismatch"; provider: IdentityProvider } // the address belongs to another identity of the provider
  | { kind: "suspended" }
  | { kind: "mfa-enabled"; provider: IdentityProvider } // the account needs a code, which the provider cannot give
  | { kind: "invalid-credentials" } // the address and the password do not match an account
  | { kind: "email-not-verified"; email: string } // a new link can be sent to the address
  | { kind: "rate-limited"; retryAfterSeconds?: number }
  | { kind: "mfa-expired" } // the code came too late, or too many were wrong
  | { kind: "failed" };

// What is wrong with a field of an account form, by the rules of the API.
export type FieldIssue =
  | "email-missing"
  | "email-malformed"
  | "password-missing"
  | "password-too-short"
  | "password-too-long"
  | "name-missing"
  | "name-too-long";

export type AuthSession =
  | { status: "unknown" } // the client has not answered yet
  | { status: "signed-out" }
  | { status: "signed-in"; account: Account };

// What the step after a first Google sign-in collects: the two
// declarations a new account needs. They are part of the type so that the
// sign-in can never start again without them.
export interface AccountSetup {
  isAgeDeclared: true;
  hasAcceptedTerms: true;
}

// The session as the app shares it, and the ways to change it.
export interface AuthSessionValue {
  session: AuthSession;
  client: AccountClient;
  // Called by the sign-in screens when a sign-in has finished.
  setSignedIn: (account: Account) => void;
  // True when the session ended. False when the client could not end it:
  // the person is then still signed in.
  signOut: () => Promise<boolean>;
  // Asks the client for the session again.
  refresh: () => Promise<void>;
}

// Asks for an account before an action: runs it at once when signed in,
// otherwise opens the auth dialog with the line of the intent and runs the
// action once, after a successful sign-in. Closing the dialog runs nothing
// and calls onCancel.
//
// It returns a function that drops the request it opened, for a caller that
// goes away while the dialog is still open: the dialog closes, and neither
// the action nor onCancel runs. It does nothing once the request is over, or
// when the call opened none.
export type RequireAuth = (
  intent: AuthIntentKey,
  action: () => void,
  options?: { onCancel?: () => void },
) => () => void;

// An action that needs an account: the line the dialog shows for it.
export interface AuthIntent {
  line: MessageDescriptor;
}

// The actions that need an account are the keys of AUTH_INTENTS: adding one
// is one entry there.
export type AuthIntentKey = keyof typeof AUTH_INTENTS;

// The accounts of the API (mypolitics-survey-producer-api): Google, or an
// e-mail address and a password.

export type AccountLanguage = "pl" | "en"; // the language of the account's e-mails
export type AccountRole = "CREATOR" | "REVIEWER" | "ADMIN";
export type SignInMethod = "password" | "google"; // how the current session started

// The account of the session, as the API describes it. The name is private:
// the API uses it only in e-mails to the person. There is no photo.
export interface Account {
  id: string;
  email: string;
  name: string;
  language: AccountLanguage;
  emailVerified: boolean;
  signedInWith: SignInMethod;
  termsUpToDate: boolean; // false: the person has to accept the current terms
  termsAcceptedAt?: string; // when the person accepted the terms they are on (ISO 8601)
  mfaEnabled: boolean;
  roles: AccountRole[];
}

export interface PasswordCredentials {
  email: string;
  password: string;
}

// A new account with an e-mail address and a password. The two declarations
// are part of the type, so a registration can never be sent without them.
export interface Registration {
  name: string;
  email: string;
  password: string;
  language: AccountLanguage;
  termsVersion: string;
  isAtLeast16: true;
  captchaToken?: string; // sent only when the page has a captcha
}

// The token of an e-mail link (address confirmation, password reset) and the
// password the person sets with it.
export interface EmailLinkSubmission {
  token: string;
  password: string;
}

export type MfaCode = { code: string } | { recoveryCode: string };

// Where the browser starts a Google sign-in. The terms version and the
// declaration of age let the API create an account for a Google identity it
// does not know yet; without them it sends the person back with
// `terms_required`.
export interface GoogleSignInOptions {
  language: AccountLanguage;
  termsVersion?: string;
  isAtLeast16?: true;
}

// How a request of the account client failed, besides its own outcomes.
export type AccountRequestFailure =
  | { kind: "rate-limited"; retryAfterSeconds?: number }
  | { kind: "failed" };

export type PasswordSignInOutcome =
  | { kind: "signed-in"; account: Account }
  | { kind: "mfa-required"; challenge: string }
  | { kind: "invalid-credentials" }
  | { kind: "invalid-email" } // the API does not take it for an address
  | { kind: "email-not-verified" }
  | { kind: "suspended" }
  | AccountRequestFailure;

export type MfaSignInOutcome =
  | { kind: "signed-in"; account: Account }
  | { kind: "invalid-code" }
  | { kind: "expired" } // the challenge is gone: sign in with the password again
  | AccountRequestFailure;

export type RegisterOutcome =
  | { kind: "accepted" } // also for an address that has an account
  | { kind: "invalid"; fields: string[] } // the fields the API refused
  | { kind: "terms-outdated"; currentTermsVersion?: string }
  | { kind: "captcha-failed" }
  | { kind: "captcha-unavailable" }
  | AccountRequestFailure;

// A request that sends an e-mail: the API accepts it whether or not an
// account has the address.
export type EmailRequestOutcome =
  | { kind: "accepted" }
  | { kind: "invalid-email" } // the API does not take it for an address
  | AccountRequestFailure;

export type EmailLinkOutcome =
  | { kind: "done" }
  | { kind: "invalid-token" } // wrong, used or expired
  | AccountRequestFailure;

export type AcceptTermsOutcome =
  | { kind: "done" }
  | { kind: "terms-outdated"; currentTermsVersion?: string }
  | { kind: "signed-out" } // the session has ended
  | { kind: "failed" };

// What the account page changes: the name, the language of the e-mails, or
// both.
export interface AccountChanges {
  name?: string;
  language?: AccountLanguage;
}

export type UpdateAccountOutcome =
  | { kind: "done"; account: Account } // the account as it is now
  | { kind: "invalid"; fields: string[] } // the fields the API refused
  | { kind: "signed-out" } // the session ended in the meantime
  | AccountRequestFailure;

export type SignOutEverywhereOutcome =
  | { kind: "done" } // every session ended, this one too
  | { kind: "signed-out" } // this session had already ended
  | AccountRequestFailure;

// A failed request to the account endpoints, as far as the app reads it.
export type AccountFailure =
  | {
      kind: "reply";
      status: number;
      reason?: string; // context.reason of the API
      message?: string;
      retryAfterSeconds?: number;
      currentTermsVersion?: string;
      invalidFields: string[];
    }
  | { kind: "no-reply" }; // no connection, a timeout, or an aborted request

// Everything the app asks of the API's accounts. Every call but getSession
// and signOut settles with an outcome and never rejects.
export interface AccountClient {
  // The account of this browser's session, or null without one. Rejects
  // when the API cannot be reached or answers what cannot be read.
  getSession: () => Promise<Account | null>;
  signInWithPassword: (
    credentials: PasswordCredentials,
  ) => Promise<PasswordSignInOutcome>;
  completeMfaSignIn: (
    challenge: string,
    code: MfaCode,
  ) => Promise<MfaSignInOutcome>;
  // The address the browser opens to sign in with Google. It is a page of
  // the API that leads to Google and back, never a request of the app.
  getGoogleSignInUrl: (options: GoogleSignInOptions) => string;
  register: (registration: Registration) => Promise<RegisterOutcome>;
  resendVerification: (email: string) => Promise<EmailRequestOutcome>;
  verifyEmail: (submission: EmailLinkSubmission) => Promise<EmailLinkOutcome>;
  requestPasswordReset: (email: string) => Promise<EmailRequestOutcome>;
  confirmPasswordReset: (
    submission: EmailLinkSubmission,
  ) => Promise<EmailLinkOutcome>;
  acceptTerms: (termsVersion: string) => Promise<AcceptTermsOutcome>;
  updateAccount: (changes: AccountChanges) => Promise<UpdateAccountOutcome>;
  // Ends every session of the account, the one of this browser too.
  signOutEverywhere: () => Promise<SignOutEverywhereOutcome>;
  // Rejects when the session could not be ended.
  signOut: () => Promise<void>;
}

// The part of Cloudflare Turnstile's browser API the registration uses
// (window.turnstile, from TURNSTILE_SCRIPT_URL).
export interface TurnstileRenderOptions {
  sitekey: string;
  language?: string;
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": () => void;
}

export interface TurnstileApi {
  render: (container: HTMLElement, options: TurnstileRenderOptions) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
}

// Why the registration was not accepted, as the card says it (the fields
// the API refused are said under the fields).
export type SignUpError =
  | { kind: "captcha-failed" }
  | { kind: "captcha-unavailable" }
  | { kind: "terms-outdated" }
  | { kind: "rate-limited"; retryAfterSeconds?: number }
  | { kind: "failed" };
