import type { Orientation } from "./orientation";
import type { ResultEntry } from "./results";
import type { SurveyAnswerKind, SurveyCategory } from "./survey";

export type PoleSide = "start" | "end";

export type PoleValues = Record<PoleSide, number>;

// The ranking a scene explains: the whole one, or the one of a category.
export interface SceneRanking {
  entries: readonly ResultEntry[];
  category?: Pick<SurveyCategory, "id" | "name">;
}

// One result of a ranking, as a scene speaks of it.
export interface RankedResult {
  orientation: Orientation;
  name: string;
  value: number;
  place: number; // from 1; results with the same shown percent share it
  isTied: boolean;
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
  effectAngle?: number; // degrees clockwise from the right, when the effect has a direction
  note?: string; // a second line under the answer
}

// Answers that did the same to the result.
export interface AnswerGroup {
  id: string;
  title: string;
  items: AnswerItem[];
  isQuiet?: boolean; // they changed nothing, so they stand behind the others. Default false
}
