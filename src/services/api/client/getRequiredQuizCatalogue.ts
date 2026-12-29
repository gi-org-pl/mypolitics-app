import axios, { type AxiosAdapter } from "axios";

import { toApiFailure } from "@/services/api/utils/error/toApiFailure";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { toQuizListEntry } from "@/utils/quiz-list/toQuizListEntry";

import { apiClient } from "./apiClient";
import { getQuizCatalogue } from "./getQuizCatalogue";
import { getQuizCatalogueItems } from "./getQuizCatalogueItems";

const knowNone = async () => undefined;

const getReason = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message || (axios.isAxiosError(error) && error.code) || "";
  }

  const failure = toApiFailure(error);

  return "status" in failure ? `status ${failure.status}` : failure.kind;
};

// Stops a build that cannot read the list with an error its log can show: what
// the client rejects with is no Error, and the log would hold nothing of it.
const stopWithReason = (error: unknown): never => {
  throw new Error(
    `The list of quizzes cannot be read from ${apiClient.defaults.baseURL}/v1/survey: ${getReason(error)}`,
  );
};

// Reads the list past the mocks. The failure is taken from the adapter: the
// client keeps only its kind.
const readApiList = async (language: string) => {
  const networkAdapter = axios.getAdapter(axios.defaults.adapter);
  let failure: unknown;

  const adapter: AxiosAdapter = async (config) => {
    try {
      return await networkAdapter(config);
    } catch (error) {
      failure = error;
      throw error;
    }
  };

  return getQuizCatalogueItems(language, knowNone, { adapter }).catch(
    (error: unknown) => stopWithReason(failure ?? error),
  );
};

// The quizzes of the lists for a build that is published: it rejects when the
// API lists fewer than `minimum` quizzes, or when one it lists is missing from
// the result. The mocks of quizzes stand in for an API that does not answer,
// so the first reading goes past them, unless the build is not to ask the API
// at all. A quiz whose details cannot be read stays in the list, and the build
// names it: its page needs none of them, and its card gets them in the browser.
// It names a quiz with no address yet too, which stays in the list and gets no
// page of its own (`listedQuizzesLoader`).
export const getRequiredQuizCatalogue = async (
  minimum: number,
  language: string,
): Promise<QuizListEntry[]> => {
  const isOffline = import.meta.env.VITE_QUIZ_LIST_OFFLINE === "true";
  const { items } = await (isOffline
    ? getQuizCatalogueItems(language, knowNone).catch(stopWithReason)
    : readApiList(language));

  if (items.length < minimum) {
    throw new Error(
      `The API lists ${items.length} quizzes and the build needs ${minimum}`,
    );
  }

  const quizzes = await getQuizCatalogue(language, knowNone).catch(
    stopWithReason,
  );
  const slugs = new Set(quizzes.map(({ slug }) => slug));
  const missing = items
    .map((item) => toQuizListEntry(item).slug)
    .filter((slug) => !slugs.has(slug));

  if (missing.length > 0) {
    throw new Error(`The list of quizzes lost ${missing.join(", ")}`);
  }

  const bare = quizzes.filter(({ hasDetails }) => !hasDetails);

  if (bare.length > 0) {
    console.warn(
      `Quizzes built without their details: ${bare.map(({ slug }) => slug).join(", ")}`,
    );
  }

  const unaddressed = quizzes.filter(({ slug, surveyId }) => slug === surveyId);

  if (unaddressed.length > 0) {
    console.warn(
      `Quizzes built without a page, as they have no address yet: ${unaddressed.map(({ name, surveyId }) => `${name} (${surveyId})`).join(", ")}`,
    );
  }

  return quizzes;
};
