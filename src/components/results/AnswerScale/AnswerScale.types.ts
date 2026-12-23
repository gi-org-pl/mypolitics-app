import type { DrawnPerson } from "@/types/comparison";
import type { SurveyPossibleAnswer, SurveyQuestion } from "@/types/survey";

// An answer was pressed: which stop of the scale, and the element of it.
export type PressAnswer = (position: number, stop: Element) => void;

export interface AnswerScaleProps {
  question: SurveyQuestion;
  answers: SurveyPossibleAnswer[][]; // the answers of each person, in the order of the people
  people: DrawnPerson[]; // everyone of the comparison, the taker first
  onAnswer?: PressAnswer; // given = the stops are answers to press, with nobody on them
}

// The people standing on one stop of the scale, and its answer.
export interface ScaleStop {
  position: number; // 0 = the first stop
  answer?: SurveyPossibleAnswer; // the possible answer of this stop. Absent = the question has none
  people: number[]; // the places of the people who chose it
}

// What the scale of a question draws: its stops, the gap between the taker
// and the nearest other answer, and the band over an orientation's answers.
export interface ScaleDrawing {
  stops: ScaleStop[];
  gap?: { from: number; to: number }; // stop positions. Absent = no gap
  band?: { from: number; to: number }; // stop positions. Absent = nobody has several answers
}
