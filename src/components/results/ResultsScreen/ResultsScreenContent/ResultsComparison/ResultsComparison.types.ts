import type { Dispatch, RefObject, SetStateAction } from "react";
import type {
  ComparisonCounts,
  ComparisonMode,
  DifferenceFilter,
  DrawnPerson,
  FriendSide,
  LinkedPerson,
  OrientationChoice,
  OtherSide,
  StoredComparison,
} from "@/types/comparison";

import type { Orientation, OrientationType } from "@/types/orientation";
import type { ResolvedModule } from "@/types/results";

import type { ReadyResults } from "../../ResultsScreen.types";

// The side of the taker: the quiz, the result with its identifier, and what
// it was resolved to. The same as the screen draws "Your results" from.
export interface ComparisonContext
  extends Pick<ReadyResults, "survey" | "result" | "resolved"> {
  pagePerson?: DrawnPerson; // who the result of the page is, when it is not the viewer's. Absent = the viewer, "you"
}

export interface ResultsComparisonProps extends ComparisonContext {
  linkPeople?: LinkedPerson[]; // the people of a comparison link the result was opened with, the result first. Absent = no link
  onLinkUsed?: () => void; // the link was added to the comparison this browser keeps for its own result, and has nothing more to say
  request?: ComparisonRequest; // a comparison with an orientation asked for from outside the tab. Absent = none
}

// A comparison with an orientation asked for from outside the tab - the
// details of an orientation on a bar. A new request has a new `count`.
export interface ComparisonRequest {
  orientationId: string;
  count: number;
}

// The states of a comparison, as the spec lists them. An enum, written as a
// constant with a type of the same name - see ApiFailureKind in types/api.ts.
export const ComparisonStatus = {
  Choosing: "choosing", // no comparison runs
  Fetching: "fetching", // the result of a friend is on the way
  Refused: "refused", // the result of a friend cannot be used
  Comparing: "comparing", // a comparison runs
  Restoring: "restoring", // the friends of a comparison kept in this browser are on the way
} as const;

export type ComparisonStatus =
  (typeof ComparisonStatus)[keyof typeof ComparisonStatus];

// Why the result of a friend cannot be used. An enum, like ComparisonStatus.
export const FriendRefusal = {
  Own: "own", // it is the identifier of the taker
  OtherSurvey: "other-survey", // it was handed in for another survey
  Unreadable: "unreadable", // it does not exist, is not calculated, or cannot be read
  Added: "added", // it is already in the comparison
} as const;

export type FriendRefusal = (typeof FriendRefusal)[keyof typeof FriendRefusal];

// What a running comparison can show under the agreement bar. The value of
// a view is also the value of its tab, so it differs from the value of every
// other tab of the screen.
export const ComparisonView = {
  Results: "compared-results", // the modules of the taker with the other side laid over them
  Questions: "compared-questions", // the questions with the answers of both sides
  Overview: "compared-overview", // the closest result of everyone, the matrix of a group, and where everyone agrees and differs most
} as const;

export type ComparisonView =
  (typeof ComparisonView)[keyof typeof ComparisonView];

interface ChoiceState {
  mode: ComparisonMode; // the mode shown; the one last used once a comparison ended
  friendId: string; // the text of the field of the friend, as typed
}

export interface ChoosingState extends ChoiceState {
  status: typeof ComparisonStatus.Choosing;
  missing?: string[]; // the people kept for a comparison whose results could not be read, by name. Absent = none
}

export interface FetchingState extends ChoiceState {
  status: typeof ComparisonStatus.Fetching;
  mode: typeof ComparisonMode.Friend;
  requestedId: string; // the identifier the result is asked for by
}

export interface RefusedState extends ChoiceState {
  status: typeof ComparisonStatus.Refused;
  mode: typeof ComparisonMode.Friend;
  refusal: FriendRefusal;
}

// The entry that adds one more friend to a running comparison: the text of
// its field, as typed, and the identifier asked for, or why the result
// cannot be added.
export interface FriendEntry {
  friendId: string;
  requestedId?: string;
  refusal?: FriendRefusal;
}

export interface RestoringState extends ChoiceState {
  status: typeof ComparisonStatus.Restoring;
  mode: typeof ComparisonMode.Friend;
  stored: StoredComparison; // the comparison kept for the result of the taker
}

export interface ComparingState {
  status: typeof ComparisonStatus.Comparing;
  other: OtherSide; // who the taker is compared with; its mode is the mode of the comparison
  score?: number; // the agreement score, 0-100. Absent = no question agrees or disagrees
  counts: ComparisonCounts; // what the score is counted from
  modules?: ResolvedModule[]; // the result of a friend, resolved as the modules of the taker are. Absent for an orientation
  views: ComparisonView[]; // what this comparison can show, in the order of the switch
  view?: ComparisonView; // the view shown. Absent = this comparison has no view
  friends: FriendSide[]; // every friend, in the order they were added; the first is the other side. None for an orientation
  stored?: StoredComparison; // the friends as this browser keeps them: their slots and names. Absent for an orientation
  entry?: FriendEntry; // the entry of one more friend, while it is open
  questionFilter?: DifferenceFilter; // which questions the questions view lists. Absent = all of them
  taker?: DrawnPerson; // who the result of the page is, when it is not the viewer's: with friends one of the people kept, by their name and tint. Absent = the viewer, "you"
  missing?: string[]; // the people kept for the comparison whose results could not be read, by name. Absent = none
  pair?: OpenedPair; // a pair of the group opened from its matrix, shown in place of the group. Absent = the group is shown
}

// A pair of a group opened from the matrix: the two compared on their own,
// the first of them in the place of the taker.
export interface OpenedPair {
  first: number; // the place of the first of the two in the list of the group, the taker first
  second: number; // the place of the second, after the first
  context: ComparisonContext; // the side of the first of the two: their result, laid out
  comparison: ComparingState; // the two compared, with the first as `taker` when it is not the viewer
}

// One state at a time: what the tab draws follows from it alone.
export type ComparisonState =
  | ChoosingState
  | FetchingState
  | RefusedState
  | RestoringState
  | ComparingState;

// The states the mode selector is drawn in: every one but comparing.
export type ComparisonChoiceState = Exclude<ComparisonState, ComparingState>;

// What the taker can do. Each does nothing in a state that does not allow it.
export interface ComparisonActions {
  chooseMode: (mode: ComparisonMode) => void;
  enterFriendId: (text: string) => void; // the field of the friend changed
  pickOrientation: (orientationId: string) => void;
  compareWithOrientation: (orientationId: string) => void; // from anywhere on the screen: ends a comparison that runs, and starts this one
  chooseView: (view: ComparisonView) => void;
  end: () => void; // the control that ends the comparison
  openFriendEntry: () => void; // the place for one more person was chosen
  closeFriendEntry: () => void;
  enterAnotherFriendId: (text: string) => void; // the field of the entry changed
  renameFriend: (resultId: string, name: string) => void; // an empty name gives back the default one
  removeFriend: (resultId: string) => void;
  switchOrientation: (orientationId: string) => void; // the quick switch of a comparison with an orientation
  showQuestions: (filter: DifferenceFilter) => void; // the questions view, with a filter: the footer of a card
  chooseQuestionFilter: (filter: DifferenceFilter) => void;
  openPair: (first: number, second: number) => void; // a cell of the matrix of a group, by the places of the two in the list, the taker first
  closePair: () => void; // back from a pair to its group
}

export interface ResultsComparisonControls extends ComparisonActions {
  state: ComparisonState;
  orientations: Orientation[]; // the offered orientations. None = the orientation mode is not offered
  people: DrawnPerson[]; // the others of a running comparison as they are drawn. None while none runs
  canAddFriend: boolean; // a running comparison with friends has room for one more
  link?: string; // the address of the running comparison with friends, to pass on. Absent = nothing to pass on
  join?: ComparisonJoin; // how the viewer can join a comparison they are not in. Absent = they are in it
  orientationChoices: OrientationChoice[]; // the offered orientations with what a comparison would give, in the order of the quiz
  orientationGroupLabels: Partial<Record<OrientationType, string>>; // the quiz's own names of the picker's groups, by type. A type absent = named by its type
}

// Where the viewer goes to join a comparison they are not in: their own
// result of the quiz, known to this browser, compared with everyone of it;
// or the quiz, to come back with a result. Absent = not offered.
export interface ComparisonJoin {
  ownPath?: string;
  quizPath?: string;
}

// The name a friend goes by until the taker gives one: by the letter of their
// slot once the comparison has had two friends, and without one before.
export type FriendNamer = (letter?: string) => string;

// What every view of a running comparison is given. The content of a view is
// a component that takes exactly this.
export interface ComparisonViewProps extends ComparisonContext {
  comparison: ComparingState;
  onPairOpen?: (first: number, second: number) => void; // a cell of the matrix of a group was chosen. Absent = the cells are not controls
  onQuestionFilterChange?: (filter: DifferenceFilter) => void; // the filter of the questions view changed
  onShowQuestions?: (filter: DifferenceFilter) => void; // a card of the overview opens every question of its side
}

// What the reads of a comparison work with: the state they hand results to.
export interface ComparisonReads {
  state: ComparisonState;
  setState: Dispatch<SetStateAction<ComparisonState>>;
  context: ComparisonContext;
  nameFriend: FriendNamer;
}

// The places the focus moves to around the entry of one more friend.
export interface EntryFocus {
  summaryRef: RefObject<HTMLDivElement | null>;
  entryRef: RefObject<HTMLElement | null>;
}
