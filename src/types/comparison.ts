import type { AvatarValue } from "@/types/avatar";
import type { Orientation, OrientationType } from "@/types/orientation";
import type {
  SurveyPossibleAnswer,
  SurveyQuestion,
  SurveyResult,
} from "@/types/survey";

// A point on a drawing, in pixels from its top left corner.
export interface PixelPoint {
  x: number;
  y: number;
}

// A rectangle on a drawing, in pixels from its top left corner.
export interface PixelBox {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

// How the markers of a comparison are spread along an axis: each one is a
// circle of `size`, with at least `gap` between two of them, and its centre
// stays between `min` and `max` (pixels along the track).
export interface AxisMarkerOptions {
  size: number;
  gap: number;
  min: number;
  max: number;
}

// Markers of an axis drawn next to each other, `step` apart, because their
// true positions are too close.
export interface MarkerRun {
  indexes: number[]; // the markers of the run, from left to right
  values: number[]; // their true positions, in the same order
  start: number; // where the first of them is drawn
}

// How the markers of a comparison are spread on a map (the compass): no two
// centres closer than `minDistance`, every centre inside `bounds` when given.
export interface MapMarkerOptions {
  minDistance: number;
  bounds?: PixelBox;
}

// What kind the other side of a comparison is. An enum, written as a constant
// with a type of the same name - see ApiFailureKind in types/api.ts.
export const ComparisonMode = {
  Friend: "friend", // another result of the same quiz, known by its identifier
  Orientation: "orientation", // an orientation of the quiz
} as const;

export type ComparisonMode =
  (typeof ComparisonMode)[keyof typeof ComparisonMode];

// A person the taker compares with, as the comparison keeps them in this
// browser: their result, their place in the order of adding - which gives
// their tint and their letter and is kept when others are removed - and the
// name the taker gave them. Absent name = the default name.
export interface ComparedPerson {
  resultId: string;
  slot: number; // 0-5
  name?: string;
}

// A person a comparison link carries: their result, and the name the sender
// gave them. Absent name = the default name.
export interface LinkedPerson {
  resultId: string;
  name?: string;
}

// A comparison as this browser keeps it, one per result of the taker.
export interface StoredComparison {
  mode: ComparisonMode; // the kind of the other side
  people: ComparedPerson[]; // the others, in the order of adding
  isLettered: boolean; // the friends are told apart by letters: set once there are two, kept until none is left
}

// A result handed in from this browser: the quiz it was handed in for, and
// its identifier. The comparisons opened from a link offer to join with it.
export interface OwnResult {
  surveyId: string;
  resultId: string;
}

// A friend as the other side: the person they are drawn as, and their result.
export interface FriendSide {
  mode: typeof ComparisonMode.Friend;
  orientation: Orientation; // a person orientation whose identifier is the friend's result identifier
  result: SurveyResult;
}

// Who stands in a comparison: the taker, a friend, or an orientation of the
// quiz. An enum, like ComparisonMode.
export const PersonKind = {
  Taker: "taker",
  Friend: "friend",
  Orientation: "orientation",
} as const;

export type PersonKind = (typeof PersonKind)[keyof typeof PersonKind];

// A person of a comparison as it is drawn: who they are, the name they go by
// here, and their colour - the tint of a friend, the colour of an
// orientation - and, for an orientation, its image and its avatar, which wins
// over the image.
export interface DrawnPerson {
  id: string;
  kind: PersonKind;
  name: string;
  color?: string;
  imageUrl?: string;
  avatar?: AvatarValue;
}

// An orientation of the quiz as the other side. It has answers and no result.
export interface OrientationSide {
  mode: typeof ComparisonMode.Orientation;
  orientation: Orientation;
}

// The other side of a comparison. There is one at a time.
export type OtherSide = FriendSide | OrientationSide;

// How much of a quiz an orientation has answers for: the questions where at
// least one possible answer lists it, of all the questions of the quiz, and
// that as a share, 0-1. A quiz with no questions has a share of 0.
export interface OrientationCoverage {
  answered: number;
  total: number;
  share: number;
}

// How the two sides stand on one question. An enum, like ComparisonMode.
export const Agreement = {
  Agree: "agree",
  Disagree: "disagree",
  Neither: "neither", // one side has nothing to compare
} as const;

export type Agreement = (typeof Agreement)[keyof typeof Agreement];

// Which questions a comparison lists by how far the answers are apart. An
// enum, like ComparisonMode.
export const DifferenceFilter = {
  Difference: "difference", // the answers differ
  Agreement: "agreement", // the same answer
  All: "all", // every question, also those that cannot be compared
} as const;

export type DifferenceFilter =
  (typeof DifferenceFilter)[keyof typeof DifferenceFilter];

// How a group stands on one question: how far apart its answers are at most,
// and whether all of them chose the same answer. Absent spread = fewer than
// two of them answered, so there is nothing to compare.
export interface GroupSplit {
  spread?: number;
  isUnanimous: boolean;
}

// A question of the quiz with what each side answers it, and how they stand.
export interface ComparedQuestion {
  question: SurveyQuestion;
  answer?: SurveyPossibleAnswer; // the taker's. Absent = the taker did not answer
  otherAnswers: SurveyPossibleAnswer[]; // the other side's: the one a friend chose, or every one that lists the orientation
  agreement: Agreement;
}

// The agreement of two people of a comparison. People are named by their
// place in the list of the comparison, the taker first; `first` comes before
// `second` in that list. The score is the agreement score of the two, 0-100,
// computed as for a friend today. Absent = no question both answered.
export interface PairAgreement {
  first: number;
  second: number;
  score?: number;
}

// Where a score of a pair stands, from a clear difference to a clear
// agreement, in five steps. An enum, like ComparisonMode.
export const AgreementLevel = {
  StrongDifference: "strong-difference",
  Difference: "difference",
  Even: "even",
  Agreement: "agreement",
  StrongAgreement: "strong-agreement",
} as const;

export type AgreementLevel =
  (typeof AgreementLevel)[keyof typeof AgreementLevel];

// One cell of the matrix of pairs: a pair, and the step its score is on.
// Absent level = the pair has no score.
export interface PairMatrixCell extends PairAgreement {
  level?: AgreementLevel;
}

// How the questions of a comparison stand: how many the two sides agree on,
// do not, and cannot compare, and how many of all the questions of the quiz
// the other side has an answer to.
export interface ComparisonCounts {
  agreements: Record<Agreement, number>;
  answered: number;
  total: number;
}

// An orientation as the cards of a comparison show it: the value of each
// person, in the order of the comparison, and how far apart the furthest two
// are.
export interface InsightOrientation {
  orientation: Orientation;
  values: number[]; // 0-100, one per person
  spread: number;
}

// One answer to a question of the cards, and who chose it: the places of
// those people in the order of the comparison.
export interface InsightAnswer {
  answer: SurveyPossibleAnswer;
  people: number[];
}

// A question as the cards show it: the answers given, each with who chose
// it, and how far apart they are.
export interface InsightQuestion {
  question: SurveyQuestion;
  answers: InsightAnswer[];
  spread: number;
}

// One card: the orientations and questions picked for it, and how many
// questions in all fall on its side.
export interface InsightSide {
  orientations: InsightOrientation[];
  questions: InsightQuestion[];
  count: number;
}

// Where people agree most and where they differ most.
export interface ComparisonInsights {
  agree: InsightSide;
  differ: InsightSide;
}

// An orientation the taker can pick, with what the comparison would give:
// the agreement, and how much of the quiz it has answers to.
export interface OrientationChoice {
  orientation: Orientation;
  score?: number; // 0-100. Absent = no question can be compared
  coverage: OrientationCoverage;
}

// The choices of one orientation type, in the order of the quiz.
export interface OrientationTypeGroup<Item> {
  type: OrientationType;
  items: Item[];
}

// What a result screen offers to the marks of its bars: whether an
// orientation can be compared with, and the way to start that comparison.
export interface OrientationComparison {
  canCompare: (orientationId: string) => boolean;
  compare: (orientationId: string) => void; // shows the comparison tab, comparing with that orientation
}
