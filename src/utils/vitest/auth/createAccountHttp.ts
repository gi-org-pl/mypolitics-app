import type { AxiosAdapter, AxiosInstance } from "axios";

import { createAccountHttpClient } from "@/services/auth/client/createAccountHttpClient";

export const TEST_API_URL = "https://api.mypolitics.test/api";

// The account HTTP client of the app, answered by this adapter instead of
// the network. Everything else - the base address, credentials, the status
// checks of Axios - is the real client's.
export const createAccountHttp = (adapter: AxiosAdapter): AxiosInstance => {
  const http = createAccountHttpClient(TEST_API_URL);
  http.defaults.adapter = adapter;

  return http;
};
