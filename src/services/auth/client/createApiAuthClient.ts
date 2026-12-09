import type { AxiosInstance } from "axios";

import { ACCOUNT_ENDPOINTS } from "@/constants/auth";
import { toApiBaseUrl } from "@/services/api/utils/request/toApiBaseUrl";
import { toGoogleSignInUrl } from "@/services/auth/utils/google/toGoogleSignInUrl";
import type { AccountClient } from "@/types/auth";

import { acceptTerms } from "./acceptTerms";
import { completeMfaSignIn } from "./completeMfaSignIn";
import { createAccountHttpClient } from "./createAccountHttpClient";
import { getCurrentAccount } from "./getCurrentAccount";
import { registerAccount } from "./registerAccount";
import { requestEmail } from "./requestEmail";
import { signInWithPassword } from "./signInWithPassword";
import { signOutEverywhere } from "./signOutEverywhere";
import { signOutSession } from "./signOutSession";
import { submitEmailLink } from "./submitEmailLink";
import { updateAccount } from "./updateAccount";

export interface ApiAuthClientOptions {
  baseUrl?: string; // default: the build's VITE_API_URL, or the default API
  timeoutMs?: number;
  http?: AxiosInstance; // the HTTP client; made from the two above when missing
}

// The accounts of the API behind the app's AccountClient.
export const createApiAuthClient = (
  options: ApiAuthClientOptions = {},
): AccountClient => {
  const baseUrl = options.baseUrl ?? toApiBaseUrl(import.meta.env.VITE_API_URL);
  const http =
    options.http ?? createAccountHttpClient(baseUrl, options.timeoutMs);

  return {
    getSession: () => getCurrentAccount(http),
    signInWithPassword: (credentials) => signInWithPassword(http, credentials),
    completeMfaSignIn: (challenge, code) =>
      completeMfaSignIn(http, challenge, code),
    getGoogleSignInUrl: (googleOptions) =>
      toGoogleSignInUrl(baseUrl, googleOptions),
    register: (registration) => registerAccount(http, registration),
    resendVerification: (email) =>
      requestEmail(http, ACCOUNT_ENDPOINTS.resendVerification, email),
    verifyEmail: (submission) =>
      submitEmailLink(http, ACCOUNT_ENDPOINTS.verification, submission),
    requestPasswordReset: (email) =>
      requestEmail(http, ACCOUNT_ENDPOINTS.passwordReset, email),
    confirmPasswordReset: (submission) =>
      submitEmailLink(http, ACCOUNT_ENDPOINTS.confirmPasswordReset, submission),
    acceptTerms: (termsVersion) => acceptTerms(http, termsVersion),
    updateAccount: (changes) => updateAccount(http, changes),
    signOutEverywhere: () => signOutEverywhere(http),
    signOut: () => signOutSession(http),
  };
};
