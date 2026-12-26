import { DEFAULT_API_URL } from "@/constants/api";
import { QUIZ_LOOKUP_TIMEOUT_MS } from "@/constants/host";

// Whether the API has a quiz with this slug or identifier. Only the status is
// read, so the quiz itself is not sent. Nothing when the API answered with
// something else than yes or no, or not in time.
export const hasApiQuiz = async (
  address: string,
): Promise<boolean | undefined> => {
  try {
    const { ok, status } = await fetch(
      `${DEFAULT_API_URL}/v1/survey/${encodeURIComponent(address)}`,
      { method: "HEAD", signal: AbortSignal.timeout(QUIZ_LOOKUP_TIMEOUT_MS) },
    );

    if (ok) return true;

    return status === 404 ? false : undefined;
  } catch {
    return undefined;
  }
};
