import type { AxiosInstance } from "axios";

import { startNewVersion } from "@/services/owner-quizzes/client/startNewVersion";
import type { QuizDraftStore } from "@/types/draft-store";

import { readSurveyFromApi } from "./readSurveyFromApi";

// Starts a new version of a published quiz of the account and gives the
// draft of this browser that edits it: the version is read from the API
// into a draft linked to it (`createLinked`), so a send updates that very
// survey. A version this browser has already (opened before, or in
// progress) opens as it is. Nothing when any step does not work.
export const importNewVersion = async (
  surveyId: string,
  store: Pick<QuizDraftStore, "load" | "create" | "createLinked">,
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

  const created = await (store.createLinked
    ? store.createLinked(version.draft, versionId)
    : store.create(version.draft));

  return created.ok ? version.draft.id : undefined;
};
