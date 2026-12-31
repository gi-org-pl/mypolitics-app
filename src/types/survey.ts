import type { StoreApi } from "zustand";

import type { DeclaredGender, QuizOrientation } from "@/types/orientation";
import type { QuizResult, ResolvedResult, ResultModule } from "@/types/results";

export type SurveyQuestionAnswerType =
  "agree-or-disagree" | "one-of-many" | "other"; // missing or unknown

export interface SurveyPossibleAnswer {
  id: string; // what an answer is recorded and sent as
  text: string;
  weight: number; // 0 when missing or not a number
  orientationIds: string[]; // only orientations the quiz has
  step?: SurveyAnswerKind; // the scale step the answer names (its API type, or a quiz draft's step); read before the text
}

export interface SurveyQuestion {
  id: string;
  categoryId?: string; // absent when the quiz has no such category
  text: string;
  explanation?: string;
  answerType: SurveyQuestionAnswerType;
  possibleAnswers: SurveyPossibleAnswer[]; // in the API's order, at least one
}

export interface SurveyCategory {
  id: string;
  name?: string;
  weight: number; // 0 when missing or not a number
  isHidden: boolean;
}

export interface SurveyAxis {
  id: string;
  name?: string;
  type: string; // "axis", "compass_x_axis", "compass_y_axis" or anything else, as sent
  description?: string;
  positiveOrientationIds: string[]; // only orientations the quiz has
  negativeOrientationIds: string[]; // only orientations the quiz has
  categoryId?: string; // only a category the quiz has
  categoryName?: string; // how a quiz published before names the category, when it has no id
  isMain: boolean;
}

// One author of a quiz, as the API keeps it (`Author`): a person or an
// organisation, by name, with its picture and the line under its name, when it
// has them.
export interface QuizAuthor {
  id: string;
  name: string;
  imageUrl?: string; // a photo, a logo or an avatar; absent: its initials stand in
  description?: string; // the line under its name
}

export interface Survey {
  id: string; // the identifier of the quiz: the one it was asked for by, or the API's for a quiz asked for by a slug
  projectId?: string; // the project the quiz belongs to: what its address is known by
  slugs?: string[]; // the addresses a reviewer gave the quiz, the main one first; none when the API does not say
  address?: string; // where a version a newer one replaced is found: the address of the newer one; none for any other
  status?: string; // the review status the API gives (PUBLISHED, DRAFT, ...); none when it does not say
  createdAt?: string; // when this version of the quiz was made; none when the API does not say
  name?: string;
  description?: string; // in the language the quiz was read in
  logoUrl?: string; // the address of the quiz's logo
  imageUrl?: string; // the address of the quiz's banner
  isOfficial: boolean;
  averageFinishTime?: number; // minutes for the whole quiz
  algorithm?: string;
  defaultLanguage?: string;
  supportedLanguages: string[];
  orientations: QuizOrientation[];
  categories: SurveyCategory[]; // in the API's order
  axes: SurveyAxis[]; // in the API's order
  questions: SurveyQuestion[]; // in the API's order, at least one
  totalSolvedSurveys?: number; // how many times the quiz's project was solved, read with the project; absent when the API does not say
  resultModules: ResultModule[]; // in the order they are drawn; at most one header, and it comes first
  authors?: QuizAuthor[]; // in the API's order; absent or empty: the page names none
  tags?: string[]; // its topics and special tags, as the API keeps them
}

// Where reading a quiz stands: on its way, or how it ended. An enum - see
// ApiFailureKind in types/api.ts for why it is a constant with a type of the
// same name.
export const SurveyLoadStatus = {
  Loading: "loading", // no reply yet; never the status of a result
  Ready: "ready",
  NotFound: "not-found", // no such quiz, or no question of it can be asked
  Failed: "failed", // no reply, a refusal, or a reply that is not a quiz
} as const;

export type SurveyLoadStatus =
  (typeof SurveyLoadStatus)[keyof typeof SurveyLoadStatus];

export type SurveyLoadResult =
  | { status: typeof SurveyLoadStatus.Ready; survey: Survey }
  | { status: typeof SurveyLoadStatus.NotFound }
  | { status: typeof SurveyLoadStatus.Failed };

// What a screen that reads a quiz is told: the result, or that it is on
// its way.
export type SurveyLoadState =
  { status: typeof SurveyLoadStatus.Loading } | SurveyLoadResult;

export type ResidenceAreaSize =
  | "village"
  | "city_below_50k"
  | "city_below_200k"
  | "city_below_500k"
  | "city_over_500k";

export type EducationLevel =
  "primary" | "basic_vocational" | "secondary" | "higher";

export interface ResultInputDemographics {
  gender: DeclaredGender;
  age: number;
  residenceAreaSize: ResidenceAreaSize;
  education: EducationLevel;
}

export interface ResultInputAnswer {
  questionId: string;
  answerId: string;
}

export interface ResultInput {
  surveyId: string;
  sessionId: string; // becomes the identifier of the result
  prioritizedCategories: string[]; // category identifiers
  demographics?: ResultInputDemographics; // all four or left out
  answers: ResultInputAnswer[];
}

// How handing the answers in ended. An enum, like SurveyLoadStatus.
export const CreateResultOutcome = {
  Stored: "stored", // created, or a result with this identifier already exists
  Refused: "refused", // any other reply of the API
  Unreachable: "unreachable", // no connection, or no reply in time
} as const;

export type CreateResultOutcome =
  (typeof CreateResultOutcome)[keyof typeof CreateResultOutcome];

// A result as read from the API. It is a `QuizResult`, so it is handed to
// `resolveResult` as it is: its scores are empty until it is calculated, and
// its answers are the ones handed in.
export interface SurveyResult extends QuizResult {
  id: string; // the identifier the result was asked for by; it seeds the region of its compass
  isCalculated: boolean;
  surveyId?: string; // the survey the result was handed in for
  createdAt?: string; // when the answers were stored; none when the API does not say
}

// A result calculated in the browser for a run that hands nothing in, with
// what the result screen draws of it.
export interface LocalResult {
  result: SurveyResult;
  resolved: ResolvedResult;
}

// How reading a result ended. An enum, like SurveyLoadStatus.
export const ResultLoadStatus = {
  Ready: "ready", // the API has the result, calculated or not yet
  NotFound: "not-found", // the API has no such result
  Failed: "failed", // no reply, a refusal, or a reply that is not a result
} as const;

export type ResultLoadStatus =
  (typeof ResultLoadStatus)[keyof typeof ResultLoadStatus];

export type ResultLoadResult =
  | { status: typeof ResultLoadStatus.Ready; result: SurveyResult }
  | { status: typeof ResultLoadStatus.NotFound }
  | { status: typeof ResultLoadStatus.Failed };

// How a stored result is waited for.
export interface StoredResultOptions {
  signal: AbortSignal; // aborted = the wait was left
  surveyId?: string; // the only survey a result is of use for: one of another is not waited for
  isKnownStored?: boolean; // the API said the result is stored: a read that fails, or finds none, is tried again
}

export type ResultLinkLanguage = "pl" | "en";

// What the request for the result link is made of. The address and the
// consent come from the e-mail card; results calculation adds the rest.
export interface ResultLinkInput {
  email: string; // the address
  resultId: string; // the session identifier - the result the link opens
  marketingConsent: boolean; // SurveyEmail.hasConsent
  language: ResultLinkLanguage;
}

// How the request for the result link ended.
export const ResultLinkOutcome = {
  Accepted: "accepted", // 202
  Invalid: "invalid", // 400
  Limited: "limited", // 429
  Unavailable: "unavailable", // 503, any other reply, no connection, no reply in time, no endpoint configured
} as const;

export type ResultLinkOutcome =
  (typeof ResultLinkOutcome)[keyof typeof ResultLinkOutcome];

export type SurveyPhase =
  | "category-select"
  | "questions"
  | "checkpoints"
  | "probe-offer" // the survey of a study is offered
  | "probe" // and is being taken
  | "demographics-check" // are the remembered demographics still right
  | "demographics"
  | "email-capture"
  | "results-calculation"
  | "short-results"; // the card of the result, once it is calculated

export interface SurveyAnswerEntry {
  questionId: string;
  answerId?: string; // absent = the question was skipped
}

// The five kinds a question can produce. Each is also a valid
// `SurveyAnswerType` of the answer button.
export type SurveyAnswerKind =
  "strongly-agree" | "agree" | "disagree" | "strongly-disagree" | "custom";

export interface SurveyAnswerToDraw {
  id: string; // identifier of the possible answer
  label: string;
  kind: SurveyAnswerKind;
  step?: SurveyAnswerKind; // the step of the scale it is, however it is drawn
}

export type DemographicsFieldId =
  "age" | "gender" | "residenceAreaSize" | "education";

export type DemographicsValues = Partial<Record<DemographicsFieldId, string>>;

export interface DemographicsOption {
  value: string;
  label: string;
}

export type DemographicsOptions = Record<
  DemographicsFieldId,
  DemographicsOption[]
>;

export interface SurveyEmail {
  address: string;
  hasConsent: boolean;
}

// How far the hand-in got, and how it ended. An enum, like SurveyLoadStatus.
export const SurveyResultState = {
  NotSent: "not-sent",
  Sending: "sending",
  Created: "created",
  Calculated: "calculated",
  Failed: "failed",
} as const;

export type SurveyResultState =
  (typeof SurveyResultState)[keyof typeof SurveyResultState];

export interface SurveyTimeSample {
  questionId: string;
  seconds: number; // how long that done question was on screen
}

export interface SurveyCheckpointRecord {
  cardsShown: unknown[]; // the cards put on screen, oldest first. Their shape is survey-checkpoint-engine's
  timeSamples: SurveyTimeSample[]; // at most one per done question; a question that was not timed has none
}

export interface SurveySession {
  id: string; // random UUID v4: the session, the seed of every seeded draw, and the result identifier
  surveyId: string;
  entries: SurveyAnswerEntry[]; // one per done question: always the first questions of the quiz, in order, no gap
  prioritizedCategoryIds: string[]; // the categories picked in category select, in the order picked
  areCategoriesConfirmed: boolean;
  phase: SurveyPhase;
  areCheckpointsOff: boolean;
  demographics: DemographicsValues;
  areDemographicsGiven: boolean;
  checkpointRecord: SurveyCheckpointRecord;
  email: SurveyEmail | null; // memory only - never stored
  resultState: SurveyResultState; // memory only - never stored
  probe?: SurveySessionProbe; // absent: no survey of a study was offered after the questions
}

// The survey of a study offered at the end of the questions. It has a session
// and a result of its own: nothing here names either.
export interface SurveySessionProbe {
  surveyId: string;
  projectId?: string; // with the identifier, where its record is kept
  isAccepted: boolean; // false until the offer is taken, and when it is declined
}

// What is written to the storage of the tab.
export type StoredSurveySession = Omit<SurveySession, "email" | "resultState">;

// A session whose parts are of the right kind but whose content is not checked
// against the quiz yet: what storage held, or a session that fitted an earlier
// reading of the quiz. A `SurveySession` is always one of these.
export interface UnfittedSurveySession
  extends Omit<
    SurveySession,
    | "entries"
    | "prioritizedCategoryIds"
    | "phase"
    | "demographics"
    | "checkpointRecord"
  > {
  entries: readonly (SurveyAnswerEntry | undefined)[]; // `undefined` = an entry that could not be read
  prioritizedCategoryIds: readonly unknown[];
  phase?: SurveyPhase;
  demographics: Record<string, unknown>;
  checkpointRecord: {
    cardsShown: unknown[];
    timeSamples: readonly (SurveyTimeSample | undefined)[];
  };
}

export interface SurveySessionConfig {
  isEmailSendingSetUp: boolean;
}

export interface SurveyProgress {
  done: number; // answered + skipped
  all: number; // questions of the quiz
}

export type SurveyVisibleCategory = SurveyCategory & { name: string };

export interface SurveySessionApi {
  session: SurveySession;
  setCategories: (prioritizedCategoryIds: string[]) => void;
  confirmCategories: () => void; // the confirm button of category select
  skipCategories: () => void; // the skip button of category select
  answer: (answerId: string, seconds?: number) => void;
  skip: (seconds?: number) => void; // the skip button under a question
  back: () => void;
  showCheckpoint: (card: unknown) => void;
  closeCheckpoint: () => void; // the continue button of a card
  turnCheckpointsOff: () => void; // the opt-out button of a card
  turnCheckpointsOn: () => void; // the switch of the options, back on
  setCheckpointRecord: (record: SurveyCheckpointRecord) => void; // the record with a puzzle's reveal line in it
  setDemographics: (values: DemographicsValues) => void;
  fillDemographics: () => void; // the questions are done and nothing else comes first: go past the demographics when they are remembered
  answerDemographicsCheck: (isConfirmed: boolean) => void; // true = the remembered demographics are still right, false = new ones are given
  leaveDemographics: (isGiven: boolean) => void; // true = the see-results button, false = the skip button
  setEmail: (email: SurveyEmail | null) => void;
  leaveEmailCapture: (isGiven: boolean) => void; // true = the send button, false = the skip button
  setResultState: (resultState: SurveyResultState) => void;
  showShortResults: () => void; // the wait is over: the card of the result follows
  offerProbe: (probe: Pick<Survey, "id" | "projectId">) => void; // the questions are done: offer this survey of a study
  answerProbeOffer: (isAccepted: boolean) => void; // true = the take-part button, false = the skip button
  leaveProbe: () => void; // the survey of the study is done
  dropProbe: () => void; // the survey of the study cannot be had: go on as if it was never offered
  reset: () => void;
  leave: () => void; // the taker is sent to the results: the stored record is removed
  startOver: () => void; // a brand-new session, nothing carried over
}

export type SurveySessionActions = Omit<SurveySessionApi, "session">;

// The store of the session of one quiz.
export interface SurveySessionStore extends StoreApi<SurveySession> {
  // The session the store started with, when it was read from the storage of
  // the tab. Absent for a session created on this page. While the store still
  // holds this very session, the page was loaded onto it and nothing has
  // happened since.
  restoredSession?: SurveySession;
}

// The survey of a study at the end of a quiz, with the session of its own.
export interface SurveyProbe {
  survey: Survey;
  session: SurveySessionApi;
}

// What every phase of the questionnaire screen is given. The content of a
// phase is a component that takes exactly this.
export interface SurveyPhaseContentProps {
  survey: Survey;
  session: SurveySessionApi; // from useSurveySession(survey); the screen calls the hook once
  lock: () => void; // call at a press that changes the screen only after a delay; the screen releases it
  onFinish: () => void; // the result is calculated: go on to its short card
  onLeave: () => void; // end the session and open its result
  onNewerVersionOpen?: (surveyId: string) => void; // the quiz was replaced while it was taken: open its newer version
  probe?: SurveyProbe; // the survey of a study, once it is read. Absent: none, or not here yet
  onQuestionsDone?: () => void; // the last question was made done, in the same event
}

// What an event makes of a session. It returns the very session it was handed
// when the event does not apply at that moment.
export type SurveySessionAction<Arguments extends unknown[] = []> = (
  survey: Survey,
  session: SurveySession,
  ...actionArguments: Arguments
) => SurveySession;
