import axios, { type AxiosInstance } from "axios";

import { API_TIMEOUT_MS } from "@/constants/api";

// The HTTP client of the account endpoints. Unlike `apiClient` it sends the
// browser's cookies (`withCredentials`), because the session is a cookie of
// the API that the page cannot read. The survey and result requests stay on
// `apiClient`, without them, so the API cannot join an account to answers.
export const createAccountHttpClient = (
  baseUrl: string,
  timeoutMs: number = API_TIMEOUT_MS,
): AxiosInstance =>
  axios.create({
    baseURL: baseUrl,
    timeout: timeoutMs,
    withCredentials: true,
    transitional: { clarifyTimeoutError: true },
  });
