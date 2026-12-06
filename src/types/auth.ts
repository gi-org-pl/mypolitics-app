import type { MessageDescriptor } from "@lingui/core";

import type { AUTH_INTENTS } from "@/constants/auth";

// A company a person signs in with. The order of the sign-in buttons is the
// order of AUTH_PROVIDERS, not of this union.
export type IdentityProvider = "google" | "facebook" | "x";

// The account of the person signed in.
export interface AuthAccount {
  id: string;
  displayName: string;
  avatarUrl?: string; // the provider's photo; without one the initials are drawn
  email?: string; // only an address the provider verified; X often gives none
  provider: IdentityProvider; // the provider of the current sign-in
}

export type AuthSession =
  | { status: "unknown" } // the client has not answered yet
  | { status: "signed-out" }
  | { status: "signed-in"; account: AuthAccount };

// A provider sign-in that found no account. Nothing is saved until the
// person completes the account, see AccountSetup. The identifier ties the
// completion or the cancellation to this very sign-up, so a second sign-in
// in another tab of the same browser cannot take its place.
export interface PendingSignUp {
  id: string;
  provider: IdentityProvider;
  suggestedName?: string;
  avatarUrl?: string;
  email?: string;
}

// What one provider sign-in ends in.
export type SignInOutcome =
  | { kind: "signed-in"; account: AuthAccount }
  | { kind: "new-account"; signUp: PendingSignUp }
  | {
      // The provider's address belongs to an account made with another
      // provider. The accounts are never merged on the address: the person
      // signs in with the owning provider, and this one is linked then.
      kind: "account-exists";
      pendingId: string; // the pending link, for the owner's sign-in and for cancelling
      provider: IdentityProvider;
      ownerProvider: IdentityProvider;
      email: string;
    }
  // A sign-in meant to link a provider (SignInOptions.link) found nothing
  // to link to: the pending link expired, or the identity that signed in
  // belongs to another account than the one the address belongs to. No
  // session was started and nothing was linked.
  | { kind: "link-failed" }
  | { kind: "window-closed"; provider: IdentityProvider }
  | { kind: "provider-failed"; provider: IdentityProvider }
  | { kind: "failed" };

// What completes a pending sign-up. The two declarations are part of the
// type so that an account can never be completed without them.
export interface AccountSetup {
  displayName: string; // already cleaned and valid
  isAgeDeclared: true;
  hasAcceptedTerms: true;
}

export type CompleteSignUpOutcome =
  | { kind: "signed-in"; account: AuthAccount }
  | { kind: "expired" } // the pending sign-up is gone
  | { kind: "failed" };

export interface SignInOptions {
  // Where a sign-in that has to leave the page for the provider comes back:
  // the sign-in page, which resumes it.
  returnTo?: string;
  // The sign-in with the provider that owns the address, after
  // "account-exists", names the pending link it completes: it links the
  // waiting provider, or fails as a whole.
  link?: string;
  // Aborting closes the provider window, settles the sign-in as a closed
  // window, and undoes whatever the sign-in started, so that closing the
  // dialog never leaves anyone signed in or anything pending.
  signal?: AbortSignal;
}

// Everything the app asks of whatever keeps the accounts. The screens talk
// only to this, so the stand-in of today and the API adapter of later are
// interchangeable.
export interface AuthClient {
  // The account of this browser's session, or null without one. Rejects
  // when the answer cannot be had; the app then treats the person as
  // signed out.
  getSession: () => Promise<AuthAccount | null>;
  signIn: (
    provider: IdentityProvider,
    options?: SignInOptions,
  ) => Promise<SignInOutcome>;
  // How a sign-in that had to leave the page ended, once the provider has
  // sent the person back; null when there is none.
  resumeSignIn: () => Promise<SignInOutcome | null>;
  // Completing the same pending sign-up again answers with the account it
  // made, so a completion whose answer was lost can be repeated safely.
  completeSignUp: (
    pendingId: string,
    setup: AccountSetup,
  ) => Promise<CompleteSignUpOutcome>;
  // Drops a pending sign-up or a pending link.
  cancelPending: (pendingId: string) => Promise<void>;
  // Rejects when the session could not be ended.
  signOut: () => Promise<void>;
}

export interface AuthSessionValue {
  session: AuthSession;
  client: AuthClient;
  // Called by the sign-in screens when a sign-in has finished.
  setSignedIn: (account: AuthAccount) => void;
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
// e-mail address and a password. The provider-only types above belong to the
// stand-in client and leave once the app runs on the API.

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
export type EmailRequestOutcome = { kind: "accepted" } | AccountRequestFailure;

export type EmailLinkOutcome =
  | { kind: "done" }
  | { kind: "invalid-token" } // wrong, used or expired
  | AccountRequestFailure;

export type AcceptTermsOutcome =
  | { kind: "done" }
  | { kind: "terms-outdated"; currentTermsVersion?: string }
  | { kind: "failed" };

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
  // Rejects when the session could not be ended.
  signOut: () => Promise<void>;
}
