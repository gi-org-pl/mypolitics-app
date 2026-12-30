import { msg } from "@lingui/core/macro";

import type { DraftStoreError } from "@/types/draft-store";
import type { OwnedQuizStatus } from "@/types/my-quizzes";
import type {
  ApiOrientationType,
  ApiPossibleAnswerType,
  PublicationStatus,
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

// The API's type of each orientation kind of the draft. A kind it has no
// type for is sent as OTHER.
export const API_ORIENTATION_TYPES: Record<string, ApiOrientationType> = {
  organisation: "PARTY",
  idea: "IDEOLOGY",
  identity: "IDENTITY",
  pole: "COMPASS",
  character: "PERSON",
  value: "VALUE",
  style: "STYLE",
  place: "PLACE",
  other: "OTHER",
};

// The API's type of each answer step of the draft; an answer without a step
// is CUSTOM.
export const API_ANSWER_TYPES: Record<string, ApiPossibleAnswerType> = {
  agree_strongly: "STRONGLY_AGREE",
  agree: "AGREE",
  disagree: "DISAGREE",
  disagree_strongly: "STRONGLY_DISAGREE",
};

// What a text the API requires gets when the draft has none in any language
// (an axis or a category not named yet): the API takes no empty text, and the
// app reads this one as no text (`packedTextSchema`).
export const EMPTY_API_TEXT = "{}";

// How many times a send reads its copy back and writes again the questions
// whose answers the API returned in another order.
export const MAX_ANSWER_ORDER_ROUNDS = 5;

// Why a new quiz of an admin session gets its owner, as the panel's history
// of the account shows it.
export const NEW_QUIZ_OWNER_REASON = msg`Quiz utworzony w edytorze`;

// The survey endpoints the editor writes a draft's copy with, relative to the
// API's base address. The status and the account's list are the owner's
// quizzes' endpoints (`OWNER_QUIZ_ENDPOINTS`).
// The API takes at most 1 MB in one request; a new survey with more questions
// than fit is written in parts. The rest is a margin.
export const MAX_SURVEY_REQUEST_BYTES = 900_000;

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

// How long a draft that opens waits for the account's version of it, once
// the account said another device changed it.
export const ACCOUNT_PULL_TIMEOUT_MS = 10_000;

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
  "not-ready",
];

// The fields of a survey of the API that hold its content: what another
// device can change in a copy. Its status, review note, tags, authors and
// dates are left out - they change without the content changing.
export const COPY_CONTENT_KEYS = [
  "title",
  "description",
  "logoUrl",
  "imageUrl",
  "averageFinishTime",
  "algorithm",
  "defaultLanguage",
  "supportedLanguages",
  "categories",
  "orientations",
  "axis",
  "questions",
] as const;

// The edit an author had not saved when the page was left: one key per draft,
// holding an `UnsavedEdit` as JSON in the browser's `localStorage`, which
// writes at once. A longer one is not kept: that storage takes a few million
// characters and the whole app shares it.
export const UNSAVED_EDIT_STORAGE_KEY_PREFIX = "mypolitics:unsaved-edit:";
export const MAX_UNSAVED_EDIT_LENGTH = 1_000_000;
