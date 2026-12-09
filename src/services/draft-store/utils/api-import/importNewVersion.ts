import type { AxiosInstance } from "axios";

import { startNewVersion } from "@/services/owner-quizzes/client/startNewVersion";
import type { QuizDraftStore } from "@/types/draft-store";

import { readSurveyFromApi } from "./readSurveyFromApi";

// Starts a new version of a published quiz of the account and gives the
// draft of this browser that edits it: the version is read from the API
// into a draft linked to it (`createLinked`), so a send updates that very
// survey. A version this browser has already (opened before, or in
// progress) opens as it is. Nothing when any step does not work, or when
// the store cannot link a draft to its survey.
export const importNewVersion = async (
  surveyId: string,
  store: Pick<QuizDraftStore, "load" | "createLinked">,
  http: AxiosInstance,
  read?: Parameters<typeof readSurveyFromApi>[1],
): Promise<string | undefined> => {
  const started = await startNewVersion(http, surveyId);

  if (!started.ok) return undefined;

  const versionId = started.surveyId;
  const existing = await store.load(versionId).catch(() => undefined);

  if (existing?.ok) return versionId;

  const version = await readSurveyFromApi(versionId, read);

  if (!version.ok) return undefined;

  // A store that cannot link a draft to its survey (one that does not talk
  // to the API) makes no version: unlinked, a send would make a new quiz.
  if (!store.createLinked) return undefined;

  const created = await store.createLinked(version.draft, versionId);

  return created.ok ? version.draft.id : undefined;
};
