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

// The error a sign-in page was opened with, read from the hash of its
// address; undefined without one. A code the app does not know yet is a
// failure of Google.
export const readSignInError = (hash: string): SignInError | undefined => {
  const code = new URLSearchParams(hash.replace(/^#/, "")).get("error");

  if (!code) return undefined;

  return GOOGLE_ERRORS[code] ?? { kind: "provider-failed", provider: "google" };
};
