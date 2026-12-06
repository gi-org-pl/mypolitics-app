import type { Account } from "@/types/auth";

// An answer of GET /v1/account/me, with the fields the app does not read, and
// the account the app makes of it. Fictional.
export const ACCOUNT_RESPONSE = {
  id: "0b6f3c4e-2d1a-4c55-9a3e-6f1d2b7c8e90",
  email: "jan@example.com",
  name: "Jan",
  language: "pl",
  status: "ACTIVE",
  termsVersion: "2026-10-01",
  termsAcceptedAt: "2026-10-01",
  emailVerifiedAt: "2026-10-01",
  termsUpToDate: true,
  mfaEnabled: false,
  signedInWith: "password",
  createdAt: "2026-10-01",
  roles: ["CREATOR"],
};

export const ACCOUNT: Account = {
  id: ACCOUNT_RESPONSE.id,
  email: "jan@example.com",
  name: "Jan",
  language: "pl",
  emailVerified: true,
  signedInWith: "password",
  termsUpToDate: true,
  termsAcceptedAt: "2026-10-01",
  mfaEnabled: false,
  roles: ["CREATOR"],
};
