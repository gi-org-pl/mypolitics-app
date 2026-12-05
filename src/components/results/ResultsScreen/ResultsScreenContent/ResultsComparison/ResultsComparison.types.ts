import type { Dispatch, RefObject, SetStateAction } from "react";
import type {
  ComparisonCounts,
  ComparisonMode,
  DifferenceFilter,
  DrawnPerson,
  FriendSide,
  OrientationChoice,
  OtherSide,
  StoredComparison,
} from "@/types/comparison";

import type { Orientation } from "@/types/orientation";
import type { ResolvedModule } from "@/types/results";

import type { ReadyResults } from "../../ResultsScreen.types";

// The side of the taker: the quiz, the result with its identifier, and what
// it was resolved to. The same as the screen draws "Your results" from.
export type ResultsComparisonProps = Pick<
  ReadyResults,
  "survey" | "result" | "resolved"
>;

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
} as const;

export type ComparisonView =
  (typeof ComparisonView)[keyof typeof ComparisonView];

interface ChoiceState {
  mode: ComparisonMode; // the mode shown; the one last used once a comparison ended
  friendId: string; // the text of the field of the friend, as typed
}

export interface ChoosingState extends ChoiceState {
  status: typeof ComparisonStatus.Choosing;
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
}

export interface ResultsComparisonControls extends ComparisonActions {
  state: ComparisonState;
  orientations: Orientation[]; // the offered orientations. None = the orientation mode is not offered
  people: DrawnPerson[]; // the others of a running comparison as they are drawn. None while none runs
  canAddFriend: boolean; // a running comparison with friends has room for one more
  orientationChoices: OrientationChoice[]; // the offered orientations with what a comparison would give, in the order of the quiz
}

// The name a friend goes by until the taker gives one: by the letter of their
// slot once the comparison has had two friends, and without one before.
export type FriendNamer = (letter?: string) => string;

// What a comparison is worked out from: the side of the taker.
export type ComparisonContext = ResultsComparisonProps;

// What every view of a running comparison is given. The content of a view is
// a component that takes exactly this.
export interface ComparisonViewProps extends ResultsComparisonProps {
  comparison: ComparingState;
  onQuestionFilterChange?: (filter: DifferenceFilter) => void; // the filter of the questions view changed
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
