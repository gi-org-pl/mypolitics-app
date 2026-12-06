import { ACCOUNT_ENDPOINTS } from "@/constants/auth";
import type { GoogleSignInOptions } from "@/types/auth";

// The address of the API's page that starts a Google sign-in, with only the
// parameters given. The declaration of age is sent only as true.
export const toGoogleSignInUrl = (
  baseUrl: string,
  options: GoogleSignInOptions,
): string => {
  const params = new URLSearchParams({ language: options.language });

  if (options.termsVersion) params.set("termsVersion", options.termsVersion);
  if (options.isAtLeast16) params.set("isAtLeast16", "true");

  return `${baseUrl.replace(/\/+$/, "")}${ACCOUNT_ENDPOINTS.googleSession}?${params}`;
};
