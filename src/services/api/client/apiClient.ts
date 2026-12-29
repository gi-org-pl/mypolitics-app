import axios from "axios";

import { API_TIMEOUT_MS } from "@/constants/api";
import { loadTemporaryMockedQuizzes } from "@/services/api/temporary-quiz-data";
import { toApiFailure } from "@/services/api/utils/error/toApiFailure";
import { createLazyAdapter } from "@/services/api/utils/request/createLazyAdapter";
import { toApiBaseUrl } from "@/services/api/utils/request/toApiBaseUrl";

export const apiClient = axios.create({
  baseURL: toApiBaseUrl(import.meta.env.VITE_API_URL),
  timeout: API_TIMEOUT_MS,
  transitional: { clarifyTimeoutError: true },
});

// With VITE_QUIZ_MOCKS=true the quizzes of the old site that are not in the
// API yet are answered in the browser (`createMockAdapter`), once the API says
// it has none at their slug, and every other request goes to the API as
// before. The mock and its quizzes are loaded on the first request. Vite
// writes the value of the variable into the build, so a build without it drops
// this branch, and with it every line of the mock.
if (import.meta.env.VITE_QUIZ_MOCKS === "true") {
  const realAdapter = axios.getAdapter(apiClient.defaults.adapter);

  apiClient.defaults.adapter = createLazyAdapter(async () => {
    const [{ createMockAdapter }, mockedQuizzes] = await Promise.all([
      import("@/services/api/utils/mock/createMockAdapter"),
      loadTemporaryMockedQuizzes(),
    ]);

    return createMockAdapter(realAdapter, mockedQuizzes);
  });
}

// Every failed request is rejected as an ApiFailure. One case never gets
// here: Axios turns down a request whose signal is already aborted before it
// is sent, with an error of its own. A call therefore reads whatever it
// catches with toApiFailure, which takes both.
apiClient.interceptors.response.use(undefined, (error: unknown) =>
  Promise.reject(toApiFailure(error)),
);
