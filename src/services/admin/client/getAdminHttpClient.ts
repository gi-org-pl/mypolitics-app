import type { AxiosInstance } from "axios";

import { toApiBaseUrl } from "@/services/api/utils/request/toApiBaseUrl";
import { createAccountHttpClient } from "@/services/auth/client/createAccountHttpClient";

let client: AxiosInstance | undefined;

// The HTTP client of the panel: the one of the account endpoints, which
// sends the session cookie, made on the first request of the panel.
export const getAdminHttpClient = (): AxiosInstance => {
  client ??= createAccountHttpClient(
    toApiBaseUrl(import.meta.env.VITE_API_URL),
  );

  return client;
};
