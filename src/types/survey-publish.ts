import type { VersionTarget } from "@/types/draft-store";
import type { SurveyReviewProblem } from "@/types/my-quizzes";
import type { QuizDraft } from "@/types/quiz-draft";

// The requests that build a quiz's copy on the API (mypolitics-survey-producer-api),
// as the editor sends them when a draft goes to review. A translatable text
// is an object of language code -> text, with every supported language.

export type ApiLanguage = "pl" | "en" | "ru" | "ua";
export type TranslatableText = Partial<Record<ApiLanguage, string>>;

export type ApiOrientationType =
  | "PARTY"
  | "IDENTITY"
  | "IDEOLOGY"
  | "COMPASS"
  | "PERSON"
  | "VALUE"
  | "STYLE"
  | "PLACE"
  | "OTHER";
export type ApiAnswerType = "ONE_OF_MANY" | "AGREE_OR_DISAGREE";
export type ApiPossibleAnswerType =
  | "STRONGLY_AGREE"
  | "AGREE"
  | "DISAGREE"
  | "STRONGLY_DISAGREE"
  | "CUSTOM";
export type ApiAxisType = "axis" | "compass_x_axis" | "compass_y_axis";

export interface ApiCategoryRequest {
  id: string;
  name: TranslatableText;
  weight: number;
  isHidden: boolean;
}

export interface ApiOrientationRequest {
  id: string;
  type: ApiOrientationType;
  generalName: TranslatableText;
  description: TranslatableText;
  color: string; // #RRGGBB
  explanation?: TranslatableText;
  longDescription?: TranslatableText;
  slogan?: TranslatableText;
  website?: string; // an https address
  logoUrl?: string; // an https address of an image
  avatar?: string; // the avatar string (an avatar or an icon), see constants/avatar/avatarRegistry
  isHidden: boolean;
  isOfficial: boolean;
  linkedOrientations: string[];
}

export interface ApiAnswerRequest {
  text: TranslatableText;
  type: ApiPossibleAnswerType;
  weight: number;
  orientationIds: string[];
}

// `id` is the API's id of this version of the question: a new one on every
// edit, as `PUT .../questions/{id}` demands.
export interface ApiQuestionRequest {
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

export interface ApiAxisRequest {
  id: string; // the draft axis id
  name: TranslatableText;
  description: string; // in the default language: the API's axis description has no translations
  type: ApiAxisType;
  categoryId?: string;
  isMain: boolean;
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
// `sent` is null while a new survey is not whole; without an `attempt` to go
// on from, the next write then makes a new survey.
export interface PublicationLink {
  draftId: string;
  surveyId: string;
  // The creator's account that wrote the copy: no other creator writes it.
  // Absent on a copy only an admin's session wrote, and on a link from before
  // the account was kept.
  accountId?: string;
  status: PublicationStatus;
  isPublic: boolean;
  reviewNote?: string;
  sent: SurveyPayload | null;
  ids: Record<string, string>; // draft category, orientation, axis id -> API id
  questionIds: Record<string, string>; // draft question id -> API question id
  sectionIds: Record<string, string>; // draft module id -> API section id
  // The payload of a write that broke off, or of one still going on: the
  // copy then holds some of `sent` and some of this, and the next write
  // reads it back first.
  attempt?: SurveyPayload;
  // Whether `sent` leaves out something of the draft: a save holds back the
  // texts the API would refuse (`toSavablePayload`).
  isPartial?: boolean;
  orphanedSurveyIds: string[]; // earlier copies that could not be updated
  // The revision of the draft the copy was last brought to: while the draft
  // has another, the account lacks some of its changes. Absent on a link
  // from before the account kept drafts as they are edited.
  syncedRevision?: number;
  // What the account held of the copy right after this browser last wrote
  // it, or broke off writing it (`CopyState`): another fingerprint there now
  // means that another device changed the copy since. Absent when it could
  // not be read; after a write that broke off it is then the one from before
  // that write.
  fingerprint?: string;
}

// What the account holds of a copy now: its content as a fingerprint, and
// its review status.
export interface CopyState {
  fingerprint: string;
  status: PublicationStatus;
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
  | "forbidden" // the API refuses this account, or another wrote the copy
  | "language" // the quiz has a language the API does not have
  | "not-draft" // the API copy is not in the status the change starts from
  | "in-use" // an orientation or a category to remove is still used on the API
  | "source-changed" // the quiz to replace is no longer published, or has another owner
  | "languages-changed" // the draft's languages are not those of the quiz it replaces
  | "moved-on" // another device may have changed the copy since a write of this browser broke off
  | "not-ready" // the API found the quiz incomplete for review (`problems`)
  | "untitled" // a draft without a title: the account can keep nothing of it yet
  | "refused" // the API rejected a request (validation, policy)
  | "unreachable"; // no answer, a timeout, a server error

export type RemoteResult<T> =
  | { ok: true; value: T }
  | {
      ok: false;
      error: RemoteError;
      link?: PublicationLink; // what is left of a send that broke off
      ownerAssigned?: true; // a new version failed after the admin became the quiz's owner
      problems?: SurveyReviewProblem[]; // why the API found the quiz incomplete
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
  // `onProgress` is told of the copy as soon as the API has it, with the
  // payload being written to it, and of the whole copy before the review is
  // asked for: a page left before the write ends then knows what to go on
  // from.
  publish(
    draft: QuizDraft,
    link?: PublicationLink,
    onProgress?: (link: PublicationLink) => void,
  ): Promise<RemoteResult<PublicationLink>>; // write or update the copy, then READY_FOR_REVIEW
  // Writes or updates the copy as `publish` does and leaves its status as it
  // is: the account keeps the draft as it is edited. A creator's session
  // only; an admin's draft goes to the API when it is sent.
  save(
    draft: QuizDraft,
    link?: PublicationLink,
    onProgress?: (link: PublicationLink) => void,
  ): Promise<RemoteResult<PublicationLink>>;
  // What the account holds of a copy now; nothing when it cannot be read.
  inspect(surveyId: string): Promise<CopyState | undefined>;
  // The copy read back as a draft, also an incomplete one.
  read(surveyId: string): Promise<RemoteResult<QuizDraft>>;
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
