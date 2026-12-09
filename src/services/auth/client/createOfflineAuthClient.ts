import type { Account, AccountClient } from "@/types/auth";

// A client that reaches no server, for stories: it holds the given session,
// leaves for Google nowhere, and every request fails. Signing out signs out.
export const createOfflineAuthClient = (
  account: Account | null = null,
): AccountClient => {
  let session = account;

  return {
    getSession: async () => session,
    signInWithPassword: async () => ({ kind: "failed" }),
    completeMfaSignIn: async () => ({ kind: "failed" }),
    getGoogleSignInUrl: () => "#google",
    register: async () => ({ kind: "failed" }),
    resendVerification: async () => ({ kind: "failed" }),
    verifyEmail: async () => ({ kind: "failed" }),
    requestPasswordReset: async () => ({ kind: "failed" }),
    confirmPasswordReset: async () => ({ kind: "failed" }),
    acceptTerms: async () => ({ kind: "failed" }),
    updateAccount: async () => ({ kind: "failed" }),
    signOutEverywhere: async () => ({ kind: "failed" }),
    signOut: async () => {
      session = null;
    },
  };
};
