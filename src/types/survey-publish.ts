import type { VersionTarget } from "@/types/draft-store";
import type { QuizDraft } from "@/types/quiz-draft";

// The requests that build a quiz's copy on the API (mypolitics-survey-producer-api),
// as the editor sends them when a draft goes to review. A translatable text
// is an object of language code -> text, with every supported language.

export type ApiLanguage = "pl" | "en" | "ru" | "ua";
export type TranslatableText = Partial<Record<ApiLanguage, string>>;

// The types every API version takes, and the ones it takes only once it has
// the `orientationIcon` feature (`SurveyApiFeatures`).
export type ApiBaseOrientationType =
  | "PARTY"
  | "IDENTITY"
  | "IDEOLOGY"
  | "COMPASS";
export type ApiOrientationType =
  | ApiBaseOrientationType
  | "PERSON"
  | "VALUE"
  | "STYLE"
  | "PLACE"
  | "OTHER";
export type ApiAnswerType = "ONE_OF_MANY" | "AGREE_OR_DISAGREE";
export type ApiAxisType = "axis" | "compass_x_axis" | "compass_y_axis";

// What the API version in use takes beyond the fields every version has.
// `orientationIcon`: an orientation's `icon` and the added types
// (mypolitics-survey-producer-api, the orientation icon release).
// `editorKeys`: the `config` and `copies` lists of orientations, categories,
// axes, questions and answers, and an axis's `categoryId`.
export interface SurveyApiFeatures {
  orientationIcon: boolean;
  editorKeys: boolean;
}

// The editor's own keys of an item that the API has no field of its own for,
// kept by the API as they are: a setting, and a text in every language.
export interface ApiConfigEntry {
  key: string;
  value: string | number | boolean;
}

export interface ApiCopyEntry {
  key: string;
  value: TranslatableText;
}

interface ApiEditorKeys {
  config?: ApiConfigEntry[];
  copies?: ApiCopyEntry[];
}

export interface ApiCategoryRequest extends ApiEditorKeys {
  id: string;
  name: TranslatableText;
  weight: number;
}

export interface ApiOrientationRequest extends ApiEditorKeys {
  id: string;
  type: ApiOrientationType;
  generalName: TranslatableText;
  description: TranslatableText;
  color: string; // #RRGGBB
  explanation?: TranslatableText;
  logoUrl?: string; // an https address of an image
  avatar?: string; // the avatar string, see constants/avatar/avatarRegistry
  icon?: string; // an icon id of the app's set
  linkedOrientations: string[];
}

export interface ApiAnswerRequest extends ApiEditorKeys {
  text: TranslatableText;
  weight: number;
  orientationIds: string[];
}

// `id` is the API's id of this version of the question: a new one on every
// edit, as `PUT .../questions/{id}` demands.
export interface ApiQuestionRequest extends ApiEditorKeys {
  id: string;
  categoryId?: string;
  text: TranslatableText;
  explanation?: TranslatableText;
  answerType: ApiAnswerType;
  possibleAnswers: ApiAnswerRequest[];
}

// The survey's own fields, without its lists.
export interface ApiSurveyFields {
  title: TranslatableText;
  description: TranslatableText;
  type: "COMMUNITY";
  isPublic: false;
  averageFinishTime: number; // minutes, an integer
  logoUrl?: string;
  imageUrl?: string;
  supportedLanguages: ApiLanguage[];
  defaultLanguage: ApiLanguage;
}

export interface ApiAxisRequest extends ApiEditorKeys {
  id: string; // the draft axis id
  name: string; // in the default language
  description: string;
  categoryId?: string;
  type: ApiAxisType;
  positiveOrientations: string[];
  negativeOrientations: string[];
}

export interface ApiSectionRequest {
  type: string;
  position: number;
  column?: string;
  orientationIds?: string[];
  axisIds?: string[];
  config?: { key: string; value: unknown }[];
  copies?: { key: string; value: TranslatableText }[];
}

// Everything a draft becomes on the API, in the draft's order. Questions are
// keyed by the draft question id (`draftId`); their API ids are assigned when
// they are sent.
export interface SurveyPayload {
  fields: ApiSurveyFields;
  categories: ApiCategoryRequest[];
  orientations: ApiOrientationRequest[];
  questions: { draftId: string; request: Omit<ApiQuestionRequest, "id"> }[];
  axes: ApiAxisRequest[];
  sections: { moduleId: string; request: ApiSectionRequest }[];
}

// Why a draft cannot go to the API at all.
export type PayloadRefusal = "language"; // a language the API does not have (de)

export type SurveyPayloadResult =
  | { ok: true; payload: SurveyPayload }
  | { ok: false; reason: PayloadRefusal };

// Where the API copy of a draft stands, in the API's review statuses
// (mypolitics-survey-producer-api #523). "approved" is the API's PUBLISHED:
// the word links stored before the API renamed it keep.
export type PublicationStatus =
  | "draft"
  | "in_review" // READY_FOR_REVIEW
  | "back_for_fixes" // sent back by a reviewer: editable, with the note
  | "approved" // PUBLISHED
  | "replaced" // NEWER_VERSION_PUBLISHED: its new version was published
  | "rejected" // final
  | "removed"; // final, after publication

// What the API holds of one draft: the survey, the API ids of its parts, and
// the payload that copy was built from, so the next send changes only what
// differs. Every copy gets ids of its own - the API's ids are unique across
// surveys, and a draft copied from an API quiz carries that quiz's ids.
// `sent` is null when a send broke off half way: the copy is then not
// trusted, and the next send makes a new survey.
export interface PublicationLink {
  draftId: string;
  surveyId: string;
  status: PublicationStatus;
  isPublic: boolean;
  reviewNote?: string;
  sent: SurveyPayload | null;
  ids: Record<string, string>; // draft category, orientation, axis id -> API id
  questionIds: Record<string, string>; // draft question id -> API question id
  sectionIds: Record<string, string>; // draft module id -> API section id
  orphanedSurveyIds: string[]; // earlier copies that could not be updated
}

// Where the links are kept: beside the drafts, keyed by the draft id.
export interface PublicationLinks {
  get(draftId: string): Promise<PublicationLink | undefined>;
  put(link: PublicationLink): Promise<void>;
  remove(draftId: string): Promise<void>;
  list(): Promise<PublicationLink[]>;
}

export type RemoteError =
  | "signed-out" // no session, or the account could not be read
  | "forbidden" // the API refuses this account (403)
  | "language" // the quiz has a language the API does not have
  | "not-draft" // the API copy is not in the status the change starts from
  | "in-use" // an orientation or a category to remove is still used on the API
  | "source-changed" // the quiz to replace is no longer published, or has another owner
  | "languages-changed" // the draft's languages are not those of the quiz it replaces
  | "refused" // the API rejected a request (validation, policy)
  | "unreachable"; // no answer, a timeout, a server error

export type RemoteResult<T> =
  | { ok: true; value: T }
  | {
      ok: false;
      error: RemoteError;
      link?: PublicationLink; // what is left of a send that broke off
      ownerAssigned?: true; // a new version failed after the admin became the quiz's owner
    };

export interface RemoteStatus {
  surveyId: string;
  status: PublicationStatus;
  isPublic: boolean;
  reviewNote?: string;
}

// Everything the editor does on the API. The only implementation that calls
// the API is `createSurveyApiRemote`.
export interface DraftRemote {
  publish(
    draft: QuizDraft,
    link?: PublicationLink,
  ): Promise<RemoteResult<PublicationLink>>; // write or update the copy, then READY_FOR_REVIEW
  withdraw(link: PublicationLink): Promise<RemoteResult<PublicationLink>>; // READY_FOR_REVIEW -> DRAFT
  // The statuses of the given copies the session can read: the account's
  // own surveys, and for an admin session also the copies it sent without
  // an owner.
  statuses(surveyIds: string[]): Promise<RemoteResult<RemoteStatus[]>>;
  remove(link: PublicationLink): Promise<RemoteResult<void>>; // a copy that is a draft or sent back
  // The published quiz a draft read from it can replace, for this session
  // (an admin session only); nothing otherwise.
  versionTarget(sourceSurveyId: string): Promise<VersionTarget | undefined>;
  // Makes a new version of that quiz and brings it to the draft: its owner
  // first when it has none, then the version, then READY_FOR_REVIEW, and
  // PUBLISHED for a reviewer - every step with the reason.
  publishVersion(
    draft: QuizDraft,
    sourceSurveyId: string,
    reason: string,
  ): Promise<RemoteResult<PublicationLink>>;
}
