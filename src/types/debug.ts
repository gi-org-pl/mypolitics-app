import type { FILL_SCOPES } from "@/constants/debug";
import type { RunningAxis, RunningScore } from "@/types/checkpoint";
import type { Orientation } from "@/types/orientation";
import type { ResolvedResult } from "@/types/results";
import type {
  ResultInput,
  SurveyPossibleAnswer,
  SurveyQuestion,
} from "@/types/survey";

// Which questions auto-fill answers: the ones still open, or every question
// of the quiz, the done ones again.
export type FillScope = (typeof FILL_SCOPES)[number];

// The answer auto-fill gives a question. Absent = the question is skipped.
export type AnswerPicker = (question: SurveyQuestion) => string | undefined;

// One orientation of the quiz with what the answers gave it so far.
export interface RankedOrientation extends RunningScore {
  orientation: Orientation; // in the form of the declared gender
}

// What the answers of a session add up to, computed the way the result of a
// mocked quiz is: from the hand-in the session would send now.
export interface DebugResult {
  input: ResultInput; // the hand-in
  resolved: ResolvedResult; // what the result screen would draw
  ranking: RankedOrientation[]; // every orientation, highest value first; no value last
  axes: RunningAxis[]; // in the quiz's order
}

// One fact about the build the app runs from. Only whether an address is
// configured, never a secret.
export type BuildFactId =
  | "mode"
  | "api"
  | "quizMocks"
  | "resultLink"
  | "answerCounts";

export interface BuildFact {
  id: BuildFactId;
  value: string | boolean; // a flag, or the address the API is asked at
}

// What one possible answer of a question does.
export interface AnswerEffect {
  answer: SurveyPossibleAnswer;
  orientations: Orientation[]; // the orientations of the quiz it feeds, in its order
}
