import type { Orientation, OrientationType } from "@/types/orientation";
import type {
  Survey,
  SurveyAnswerKind,
  SurveyPossibleAnswer,
} from "@/types/survey";

// The example quiz of the page: the part of a real quiz its result is
// calculated from.
export type HolidayQuiz = Pick<
  Survey,
  "orientations" | "categories" | "questions"
>;

// The answers to the example quiz, by question. null = the question was
// skipped; absent = it was not asked yet, which counts the same.
export type HolidayAnswers = Readonly<
  Partial<Record<string, SurveyAnswerKind | null>>
>;

// One orientation of the example quiz with its result.
export interface HolidayEntry {
  orientation: Orientation;
  points: number;
  maximum: number;
  value: number; // points as a percent of the maximum, not rounded
}

// The result of the example quiz, by orientation.
export type HolidayResult = Readonly<Record<string, HolidayEntry>>;

// An axis of the example quiz with the results of its two sides.
export interface HolidayAxisResult {
  id: string;
  start: HolidayEntry;
  end: HolidayEntry;
}

// The orientations of one type.
export interface OrientationKind {
  type: OrientationType;
  orientations: Orientation[];
}

// What one answer in a topic is worth.
export interface TopicWeight {
  id: string;
  name: string;
  weight: number; // what the points are multiplied by once the topic is important
  isImportant: boolean;
  question: string;
  answer: SurveyPossibleAnswer;
  orientation: Orientation; // the one the answer counts for
  points: number;
  mostPoints: number; // the points it gives with the topic important
}

// The part of an orientation's result that comes from one topic.
export interface TopicShare {
  id: string;
  name: string;
  room: number; // the percent of the whole result it makes up
  value: number; // the percent of its points that were given
}
