import type { Account } from "@/types/auth";

// A signed-in account for tests, with the fields a test cares about.
// Fictional.
export const createAuthAccount = (
  overrides: Partial<Account> = {},
): Account => ({
  id: "account-1",
  email: "ala.nowak@example.com",
  name: "Ala Nowak",
  language: "pl",
  emailVerified: true,
  signedInWith: "google",
  termsUpToDate: true,
  mfaEnabled: false,
  roles: ["CREATOR"],
  ...overrides,
});
