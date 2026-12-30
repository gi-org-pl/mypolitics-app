import { useRef } from "react";

import type { PressAnswer } from "@/components/results/AnswerScale/AnswerScale.types";
import { AnswerStage } from "@/components/results/AnswerStage/AnswerStage";
import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import { UNTOUCHED_VALUES } from "@/constants/module-scene";
import { answerValues } from "@/utils/module-scene/axis/answerValues";
import { getAskedSide } from "@/utils/module-scene/axis/getAskedSide";
import { getOwnValue } from "@/utils/module-scene/getOwnValue";
import { useSampleAnswers } from "@/utils/module-scene/samples/useSampleAnswers";
import { useArrival } from "@/utils/module-scene/useArrival";
import { DoubleAxisToy } from "./DoubleAxisToy/DoubleAxisToy";
import { useAnswerLine } from "./utils/useAnswerLine";
import { usePoleNames } from "./utils/usePoleNames";
import { useStatements } from "./utils/useStatements";

interface DoubleAxisSceneProps {
  module: ResolvedModuleOf<"double_axis">;
}

// The axis as a tug between its two sides: every answer to a sample
// statement throws its points to the side it speaks for, that side grows and
// the marker moves. Both are counted and shown as in the result.
export const DoubleAxisScene = ({
  module: { axis, marker, axisScale },
}: DoubleAxisSceneProps) => {
  const { answers, toss, addAnswer } = useSampleAnswers();
  const startRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const portraitRefs = { start: startRef, end: endRef };
  const hasArrived = useArrival();
  const own = {
    start: getOwnValue(axis.start),
    end: getOwnValue(axis.end),
  };
  const names = usePoleNames(axis);
  const statements = useStatements(names, own);
  const line = useAnswerLine(own, answers, names, axisScale);
  const values = hasArrived ? answerValues(own, answers) : UNTOUCHED_VALUES;

  const handleAnswer: PressAnswer = (answer, from) => {
    const side = getAskedSide(answers.length, own);
    const { color } = axis[side].orientation;

    addAnswer(answer, from, [{ to: portraitRefs[side].current, color }]);
  };

  return (
    <AnswerStage
      toy={
        <DoubleAxisToy
          axis={axis}
          marker={marker}
          axisScale={axisScale}
          values={values}
          portraitRefs={portraitRefs}
        />
      }
      statements={statements}
      answered={answers.length}
      line={line}
      toss={toss}
      onAnswer={handleAnswer}
    />
  );
};
