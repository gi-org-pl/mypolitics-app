import type { getSurvey } from "@/services/api/client/getSurvey";
import type { QuizDraftStore } from "@/types/draft-store";
import type { QuizDraft } from "@/types/quiz-draft";

import { readSurveyFromApi } from "./readSurveyFromApi";

export type ApiImportResult =
  | { ok: true; draft: QuizDraft }
  | { ok: false; error: "not-found" | "failed" | "storage" | "conflict" };

// Pulls a public quiz into a local draft: read in each of its languages
// (`readSurveyFromApi`) and stored. Nothing is written to the API.
export const importSurveyFromApi = async (
  surveyId: string,
  store: Pick<QuizDraftStore, "create">,
  read?: typeof getSurvey,
  now?: () => Date,
): Promise<ApiImportResult> => {
  const result = await readSurveyFromApi(surveyId, read, now);

  if (!result.ok) return result;

  const created = await store.create(result.draft);

  return created.ok
    ? { ok: true, draft: result.draft }
    : {
        ok: false,
        error: created.error === "conflict" ? "conflict" : "storage",
      };
};
