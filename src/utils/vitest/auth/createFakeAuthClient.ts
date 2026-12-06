import { vi } from "vitest";

import type { AccountClient } from "@/types/auth";

// An AccountClient whose every call is a mock: signed out, and every other
// call settles with an outcome that changes nothing. A test replaces what it
// needs.
export const createFakeAuthClient = (
  overrides: Partial<AccountClient> = {},
): AccountClient => ({
  getSession: vi.fn<AccountClient["getSession"]>().mockResolvedValue(null),
  signInWithPassword: vi
    .fn<AccountClient["signInWithPassword"]>()
    .mockResolvedValue({ kind: "failed" }),
  completeMfaSignIn: vi
    .fn<AccountClient["completeMfaSignIn"]>()
    .mockResolvedValue({ kind: "failed" }),
  getGoogleSignInUrl: vi
    .fn<AccountClient["getGoogleSignInUrl"]>()
    .mockReturnValue("https://api.mypolitics.test/api/v1/session/google"),
  register: vi
    .fn<AccountClient["register"]>()
    .mockResolvedValue({ kind: "failed" }),
  resendVerification: vi
    .fn<AccountClient["resendVerification"]>()
    .mockResolvedValue({ kind: "failed" }),
  verifyEmail: vi
    .fn<AccountClient["verifyEmail"]>()
    .mockResolvedValue({ kind: "failed" }),
  requestPasswordReset: vi
    .fn<AccountClient["requestPasswordReset"]>()
    .mockResolvedValue({ kind: "failed" }),
  confirmPasswordReset: vi
    .fn<AccountClient["confirmPasswordReset"]>()
    .mockResolvedValue({ kind: "failed" }),
  acceptTerms: vi
    .fn<AccountClient["acceptTerms"]>()
    .mockResolvedValue({ kind: "failed" }),
  updateAccount: vi
    .fn<AccountClient["updateAccount"]>()
    .mockResolvedValue({ kind: "failed" }),
  signOutEverywhere: vi
    .fn<AccountClient["signOutEverywhere"]>()
    .mockResolvedValue({ kind: "failed" }),
  signOut: vi.fn<AccountClient["signOut"]>().mockResolvedValue(undefined),
  ...overrides,
});
