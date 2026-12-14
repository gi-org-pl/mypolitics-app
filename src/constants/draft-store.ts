import type { DraftStoreError } from "@/types/draft-store";
import type { OwnedQuizStatus } from "@/types/my-quizzes";
import type {
  PublicationStatus,
  SurveyApiFeatures,
} from "@/types/survey-publish";

// The browser database that keeps quiz drafts and their images, and the
// channel on which one tab tells the others that it saved a draft.
export const DRAFT_STORE_DB_NAME = "mypolitics-quiz-drafts";
export const DRAFT_STORE_DB_VERSION = 1;
export const DRAFT_STORE_CHANNEL = "mypolitics-quiz-drafts";

// How an image kept in the browser's store is addressed in a draft:
// `local:` and the id the store gave it.
export const LOCAL_ASSET_PREFIX = "local:";

// The browser database that keeps, per draft, what the API holds of it (the
// survey, its ids, what was sent). Its own database, so the drafts' database
// keeps its version.
export const PUBLICATION_DB_NAME = "mypolitics-quiz-publications";
export const PUBLICATION_DB_VERSION = 1;

// The survey endpoints the editor writes a draft's copy with, relative to the
// API's base address. The status and the account's list are the owner's
// quizzes' endpoints (`OWNER_QUIZ_ENDPOINTS`).
export const SURVEY_WRITE_ENDPOINTS = {
  surveys: "/v1/survey",
  survey: (surveyId: string) => `/v1/survey/${encodeURIComponent(surveyId)}`,
  axes: (surveyId: string) => `/v1/survey/${encodeURIComponent(surveyId)}/axis`,
  axis: (surveyId: string, axisId: string) =>
    `/v1/survey/${encodeURIComponent(surveyId)}/axis/${encodeURIComponent(axisId)}`,
  axisOrder: (surveyId: string) =>
    `/v1/survey/${encodeURIComponent(surveyId)}/axis-order`,
  categories: (surveyId: string) =>
    `/v1/survey/${encodeURIComponent(surveyId)}/categories`,
  category: (surveyId: string, categoryId: string) =>
    `/v1/survey/${encodeURIComponent(surveyId)}/categories/${encodeURIComponent(categoryId)}`,
  orientations: (surveyId: string) =>
    `/v1/survey/${encodeURIComponent(surveyId)}/orientations`,
  orientation: (surveyId: string, orientationId: string) =>
    `/v1/survey/${encodeURIComponent(surveyId)}/orientations/${encodeURIComponent(orientationId)}`,
  questions: (surveyId: string) =>
    `/v1/survey/${encodeURIComponent(surveyId)}/questions`,
  question: (surveyId: string, questionId: string) =>
    `/v1/survey/${encodeURIComponent(surveyId)}/questions/${encodeURIComponent(questionId)}`,
  questionOrder: (surveyId: string) =>
    `/v1/survey/${encodeURIComponent(surveyId)}/question-order`,
  sections: (surveyId: string) =>
    `/v1/survey/${encodeURIComponent(surveyId)}/result-sections`,
  section: (surveyId: string, sectionId: string) =>
    `/v1/survey/${encodeURIComponent(surveyId)}/result-sections/${encodeURIComponent(sectionId)}`,
} as const;

// How long opening a sent draft waits for its status on the API before it
// opens with the status it knew: shorter than a write, which may be slow.
export const PUBLICATION_STATUS_TIMEOUT_MS = 5000;

// The API's review statuses in the editor's words. "approved" is the API's
// PUBLISHED: the word links stored before the API renamed it keep.
export const PUBLICATION_STATUSES_BY_API_STATUS = {
  DRAFT: "draft",
  READY_FOR_REVIEW: "in_review",
  BACK_FOR_FIXES: "back_for_fixes",
  PUBLISHED: "approved",
  NEWER_VERSION_PUBLISHED: "replaced",
  REJECTED: "rejected",
  REMOVED: "removed",
} as const satisfies Record<OwnedQuizStatus, PublicationStatus>;

// The statuses of an API copy its owner can still change: a send updates
// such a copy in place. Any other copy is left as it is and the next send
// writes a new survey.
export const EDITABLE_PUBLICATION_STATUSES: readonly PublicationStatus[] = [
  "draft",
  "back_for_fixes",
];

// The statuses that give a draft waiting for review back to its author: taken
// back, sent back for fixes, or closed by the review (rejected, removed) - the
// author can work on it again, and a closed one goes out as a new survey.
export const REOPENING_PUBLICATION_STATUSES: readonly PublicationStatus[] = [
  "draft",
  "back_for_fixes",
  "rejected",
  "removed",
];

// The statuses of a published copy: the draft behind it is read-only.
export const PUBLISHED_PUBLICATION_STATUSES: readonly PublicationStatus[] = [
  "approved",
  "replaced",
];

// The refusals of the API after which the draft is saved and stays as it
// was: only the reason is kept, for the status line.
export const DRAFT_KEPT_ERRORS: readonly DraftStoreError[] = [
  "remote",
  "unsupported-language",
  "signed-out",
  "in-use",
];

// The API's status endpoint, relative to its origin: it answers with the
// version of the API.
export const SURVEY_API_STATUS_PATH = "/";

// The first API version that has each feature the editor sends beyond the
// fields every version takes (`SurveyApiFeatures`). A feature without a
// version is not released yet, and the editor does not send it.
export const SURVEY_API_FEATURE_VERSIONS: Record<
  keyof SurveyApiFeatures,
  string | undefined
> = {
  orientationTypes: undefined,
  editorKeys: undefined,
};

export const NO_SURVEY_API_FEATURES: SurveyApiFeatures = {
  orientationTypes: false,
  editorKeys: false,
};

// What the API takes in the `config` and `copies` lists of an item: a key of
// these characters, at most this many entries, and texts of at most this many
// characters.
export const API_EDITOR_KEY_PATTERN = /^[A-Za-z0-9._]{1,64}$/;
export const API_EDITOR_KEYS_MAX_ENTRIES = 100;
export const API_EDITOR_TEXT_MAX_LENGTH = 5000;
