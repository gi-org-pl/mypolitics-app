import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import googleMark from "@/assets/icons/google-mark.svg";
import type { AuthIntent, IdentityProvider } from "@/types/auth";
import { toTrimmedText } from "@/utils/text/toTrimmedText";

export interface AuthProviderEntry {
  id: IdentityProvider;
  name: string; // the provider's own name, never translated
  // The name as it stands after a preposition of a sentence ("through",
  // "waiting for", "the window of"): Polish declines some of the names, and
  // each language says how its sentences need it.
  inflectedName: MessageDescriptor;
  continueLabel: MessageDescriptor; // the sign-in button
  mark: string; // the provider's own mark, in its own colours
}

// The providers in the order of the sign-in buttons: the API has Google
// only. A new provider is one more entry here and in IdentityProvider.
export const AUTH_PROVIDERS: AuthProviderEntry[] = [
  {
    id: "google",
    name: "Google",
    inflectedName: msg({
      message: "Google",
      comment: "The provider's name after a preposition",
    }),
    continueLabel: msg`Kontynuuj z Google`,
    mark: googleMark,
  },
];

export const getAuthProvider = (id: IdentityProvider): AuthProviderEntry =>
  AUTH_PROVIDERS.find((provider) => provider.id === id) ?? AUTH_PROVIDERS[0];

// Why an account is needed, in the terms of the action: what will be kept on
// the account, then that the first sign-in creates it. The dialog shows it
// under its heading. AuthIntentKey is read from the keys, so a new action is
// one entry here.
export const AUTH_INTENTS = {
  "create-quiz": {
    line: msg`Quiz zapiszemy na Twoim koncie. Pierwsze logowanie je zakłada.`,
  },
} satisfies Record<string, AuthIntent>;

// The version of the terms the API holds as current (its TERMS_VERSION). The
// API has no endpoint to read it, so the app sends this one; when the API
// answers that the version is not current, the person is asked to reload.
export const ACCOUNT_TERMS_VERSION = "2026-10-01";

// How long a page waits for the browser to leave for Google before it gives
// the button back (a leave stopped by the person or refused by the browser).
export const GOOGLE_LEAVE_TIMEOUT_MS = 10_000;

// The rules of the API for what a person types (its request schemas): the
// forms check the same before sending, so a refusal of the API is rare.
export const PASSWORD_MIN_LENGTH = 12;
export const PASSWORD_MAX_LENGTH = 128;
export const ACCOUNT_NAME_MAX_LENGTH = 64;

// The address a suspended account is told to write to.
export const ACCOUNT_SUPPORT_EMAIL = "relations@gi.org.pl";

// How many wrong codes end a two-step sign-in (the API's limit per
// challenge): the code step counts down from it.
export const MFA_CODE_ATTEMPTS = 5;

// The account endpoints of the API, relative to its base address.
export const ACCOUNT_ENDPOINTS = {
  currentAccount: "/v1/account/me",
  terms: "/v1/account/me/terms",
  sessions: "/v1/account/me/sessions",
  register: "/v1/account",
  verification: "/v1/account/verification",
  resendVerification: "/v1/account/verification/resend",
  session: "/v1/session",
  mfaSession: "/v1/session/mfa",
  googleSession: "/v1/session/google",
  passwordReset: "/v1/password-reset",
  confirmPasswordReset: "/v1/password-reset/confirm",
} as const;

// The site key of the registration's Turnstile widget, from the build
// (VITE_TURNSTILE_SITE_KEY). Without one the form has no widget and sends no
// captcha token.
export const TURNSTILE_SITE_KEY: string | undefined = toTrimmedText(
  import.meta.env.VITE_TURNSTILE_SITE_KEY,
);

// The script of the widget, loaded only with the registration form: it
// draws the widget where the form asks for it.
export const TURNSTILE_SCRIPT_URL =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

// How long the script of the widget may take to load before it counts as one
// that could not be loaded.
export const TURNSTILE_SCRIPT_TIMEOUT_MS = 15_000;
