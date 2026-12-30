import type { ResultEntry } from "./results";
import type { SurveyAnswerKind } from "./survey";

export type PoleSide = "start" | "end";

export type PoleValues = Record<PoleSide, number>;

// The results that race in the scene of a ranking, the highest first, each
// with its own value.
export interface Race {
  racers: ResultEntry[];
  category?: string; // the category of questions they are counted in
}

// What one question of the quiz gave an orientation, and what was answered.
export interface OrientationAnswer {
  questionId: string;
  thesis: string;
  answer?: string; // absent = the question was skipped
  kind?: SurveyAnswerKind; // absent with the answer
  points: number;
  maximum: number;
  best?: string; // the answer that would have given all of the points
}

// One answer as the dialog of a module lists it, with what it did.
export interface AnswerItem {
  id: string; // of the question
  thesis: string;
  answer?: string; // absent = the question was skipped
  kind?: SurveyAnswerKind;
  effect?: string; // what it gave, in words
  note?: string; // a second line under the answer
}

// Answers that did the same to the result.
export interface AnswerGroup {
  id: string;
  title: string;
  items: AnswerItem[];
  isQuiet?: boolean; // they changed nothing, so they stand behind the others. Default false
}
