import type { SignInError } from "@/types/auth";

// What the API's codes of a failed Google sign-in mean for the card. The API
// sends the browser to the sign-in page with `#error=<code>`.
const GOOGLE_ERRORS: Record<string, SignInError> = {
  google_cancelled: { kind: "cancelled", provider: "google" },
  google_state: { kind: "provider-failed", provider: "google" },
  google_failed: { kind: "provider-failed", provider: "google" },
  google_groups: { kind: "provider-failed", provider: "google" },
  google_unverified: { kind: "address-unverified", provider: "google" },
  google_unsupported_email: { kind: "address-unverified", provider: "google" },
  google_account_mismatch: { kind: "account-mismatch", provider: "google" },
  account_suspended: { kind: "suspended" },
  mfa_enabled: { kind: "mfa-enabled", provider: "google" },
};

// The API's code of a Google identity it has no account for, started
// without the declarations a new account needs.
export const TERMS_REQUIRED_CODE = "terms_required";

// The code a sign-in page was opened with, read from the hash of its
// address; undefined without one.
export const readSignInCode = (hash: string): string | undefined =>
  new URLSearchParams(hash.replace(/^#/, "")).get("error") || undefined;

// The error a sign-in page was opened with; undefined without one, and for
// the code that asks for the declarations (the step does). A code the app
// does not know yet is a failure of Google.
export const readSignInError = (hash: string): SignInError | undefined => {
  const code = readSignInCode(hash);

  if (!code || code === TERMS_REQUIRED_CODE) return undefined;

  return Object.hasOwn(GOOGLE_ERRORS, code)
    ? GOOGLE_ERRORS[code]
    : { kind: "provider-failed", provider: "google" };
};
