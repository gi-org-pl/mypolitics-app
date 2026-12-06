import type { AxiosInstance } from "axios";

import { ACCOUNT_ENDPOINTS } from "@/constants/auth";

// Ends the session of this browser; the API clears its cookie. Rejects when
// the API could not end it, so the person is told they are still signed in.
export const signOutSession = async (http: AxiosInstance): Promise<void> => {
  await http.delete<unknown>(ACCOUNT_ENDPOINTS.session);
};
