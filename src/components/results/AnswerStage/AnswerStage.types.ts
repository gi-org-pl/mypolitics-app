import type { ReactNode } from "react";

import type { PressAnswer } from "@/components/results/AnswerScale/AnswerScale.types";
import type { Toss } from "@/components/results/PointThrow/PointThrow.types";

export interface AnswerStageProps {
  toy: ReactNode; // the module itself, which the answers change
  statements: readonly string[]; // asked by turns
  answered: number; // how many answers were given
  line: string; // what the last one did, in one sentence
  toss: Toss | null; // its points on their way to the module
  onAnswer: PressAnswer;
}
