import type { AxiosInstance } from "axios";

import { toApiBaseUrl } from "@/services/api/utils/request/toApiBaseUrl";
import { createAccountHttpClient } from "@/services/auth/client/createAccountHttpClient";

let shared: AxiosInstance | undefined;

// The HTTP client of the owner's quizzes: the account client, because the
// list and the status change are the signed-in person's and go with the
// session cookie. Made on the first call, so only the pages that use it pay
// for it.
export const getOwnerQuizzesHttp = (): AxiosInstance => {
  shared ??= createAccountHttpClient(
    toApiBaseUrl(import.meta.env.VITE_API_URL),
  );

  return shared;
};
