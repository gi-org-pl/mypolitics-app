import { useState } from "react";

import type {
  Toss,
  TossTarget,
} from "@/components/results/PointThrow/PointThrow.types";
import { SAMPLE_ANSWERS } from "@/constants/module-scene";

import { useSceneValue } from "../useSceneValue";

const NO_ANSWERS: readonly number[] = [];

export interface SampleAnswers {
  answers: readonly number[]; // the places on the answer scale, in the order they were given
  toss: Toss | null; // the points of the last one, on their way
  addAnswer: (
    answer: number,
    from: Element,
    targets: TossTarget[],
    count?: number, // the points for each of the targets; absent = as many as an answer in favour gives
  ) => void;
}

// The answers given to the sample statements of a scene, and the points the
// last one threw. The way back takes the answers away.
export const useSampleAnswers = (): SampleAnswers => {
  const [answers, setAnswers] = useSceneValue(NO_ANSWERS);
  const [toss, setToss] = useState<Toss | null>(null);

  return {
    answers,
    toss,
    addAnswer: (
      answer,
      from,
      targets,
      count = SAMPLE_ANSWERS[answer].points,
    ) => {
      setAnswers([...answers, answer]);
      setToss({
        id: answers.length,
        from,
        count,
        targets,
      });
    },
  };
};
