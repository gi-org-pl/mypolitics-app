import { toApiBaseUrl } from "@/services/api/utils/request/toApiBaseUrl";
import { toGoogleSignInUrl } from "@/services/auth/utils/google/toGoogleSignInUrl";
import type { AccountClient } from "@/types/auth";

// The app's client, with the code that talks to the API (Axios, the schemas)
// downloaded on the first request instead of with the first page: the
// session is read right after the page starts, so it arrives before anyone
// can press a button. The Google address needs none of it and is built at
// once, because a press on the button leaves the page in the same moment.
export const createLazyAuthClient = (
  load: () => Promise<AccountClient>,
  baseUrl: string = toApiBaseUrl(import.meta.env.VITE_API_URL),
): AccountClient => {
  let loaded: Promise<AccountClient> | undefined;
  // A download that failed is not kept: the next request downloads again.
  const client = () => {
    loaded ??= load().catch((error: unknown) => {
      loaded = undefined;
      throw error;
    });

    return loaded;
  };

  return {
    getSession: async () => (await client()).getSession(),
    signInWithPassword: async (credentials) =>
      (await client()).signInWithPassword(credentials),
    completeMfaSignIn: async (challenge, code) =>
      (await client()).completeMfaSignIn(challenge, code),
    getGoogleSignInUrl: (options) => toGoogleSignInUrl(baseUrl, options),
    register: async (registration) => (await client()).register(registration),
    resendVerification: async (email) =>
      (await client()).resendVerification(email),
    verifyEmail: async (submission) => (await client()).verifyEmail(submission),
    requestPasswordReset: async (email) =>
      (await client()).requestPasswordReset(email),
    confirmPasswordReset: async (submission) =>
      (await client()).confirmPasswordReset(submission),
    acceptTerms: async (termsVersion) =>
      (await client()).acceptTerms(termsVersion),
    updateAccount: async (changes) => (await client()).updateAccount(changes),
    signOutEverywhere: async () => (await client()).signOutEverywhere(),
    signOut: async () => (await client()).signOut(),
  };
};
