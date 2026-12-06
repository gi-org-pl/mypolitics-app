import type { AxiosInstance } from "axios";

import { readAccountFailure } from "@/services/auth/utils/error/readAccountFailure";
import { toRequestFailure } from "@/services/auth/utils/error/toRequestFailure";
import type { EmailRequestOutcome } from "@/types/auth";

// Asks the API to send an e-mail to an address - a new confirmation link or a
// password reset link. The API accepts it (202) whether or not an account has
// the address.
export const requestEmail = async (
  http: AxiosInstance,
  endpoint: string,
  email: string,
): Promise<EmailRequestOutcome> => {
  try {
    await http.post<unknown>(endpoint, { email: email.trim() });

    return { kind: "accepted" };
  } catch (error) {
    return toRequestFailure(readAccountFailure(error));
  }
};
