import { toApiBaseUrl } from "@/services/api/utils/request/toApiBaseUrl";
import { toGoogleSignInUrl } from "@/services/auth/utils/google/toGoogleSignInUrl";

// The address that starts a Google sign-in for an admin who is signed in
// with a password: no terms or age, the account exists. The e-mails of the
// API come in English for an English page, in Polish otherwise.
export const toAdminGoogleSignInUrl = (
  locale: string,
  apiUrl: string | undefined = import.meta.env.VITE_API_URL,
): string =>
  toGoogleSignInUrl(toApiBaseUrl(apiUrl), {
    language: locale === "en" ? "en" : "pl",
  });
