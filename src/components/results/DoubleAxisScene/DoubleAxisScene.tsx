import { useRef, useState } from "react";

import { AnswerScale } from "@/components/results/AnswerScale/AnswerScale";
import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import { PointThrow } from "@/components/results/PointThrow/PointThrow";
import type { Toss } from "@/components/results/PointThrow/PointThrow.types";
import { SampleStatement } from "@/components/results/SampleStatement/SampleStatement";
import { SceneStage } from "@/components/results/SceneStage/SceneStage";
import { SAMPLE_ANSWERS, SAMPLE_VALUE } from "@/constants/module-scene";
import { AMBIENT_PACE_CLASS_NAME } from "@/constants/motion";
import { useArrival } from "@/utils/module-scene/useArrival";
import { useSampleQuestion } from "@/utils/module-scene/useSampleQuestion";
import { useSceneValue } from "@/utils/module-scene/useSceneValue";

import { NO_ANSWERS, NOBODY } from "./DoubleAxisScene.constants";
import { DoubleAxisToy } from "./DoubleAxisToy/DoubleAxisToy";
import { answerValues } from "./utils/answerValues";
import { getAskedSide } from "./utils/getAskedSide";
import { useAnswerLine } from "./utils/useAnswerLine";
import { usePoleNames } from "./utils/usePoleNames";
import { useStatements } from "./utils/useStatements";

interface DoubleAxisSceneProps {
  module: ResolvedModuleOf<"double_axis">;
}

// The axis as a tug between its two sides: every answer to a sample
// statement throws its points to the side it speaks for, that side grows and
// the marker moves. Both percents are counted as in the result, so both can
// be high at once.
export const DoubleAxisScene = ({
  module: { axis, marker },
}: DoubleAxisSceneProps) => {
  const [answers, setAnswers] = useSceneValue(NO_ANSWERS);
  const [toss, setToss] = useState<Toss | null>(null);
  const startRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const portraitRefs = { start: startRef, end: endRef };
  const hasArrived = useArrival();
  const own = {
    start: axis.start.value ?? SAMPLE_VALUE,
    end: axis.end.value ?? SAMPLE_VALUE,
  };
  const names = usePoleNames(axis);
  const statements = useStatements(names, own);
  const index = answers.length % statements.length;
  const question = useSampleQuestion(statements[index]);
  const line = useAnswerLine(own, answers, names);
  const values = hasArrived
    ? answerValues(own, answers)
    : { start: SAMPLE_VALUE, end: SAMPLE_VALUE };

  const handleAnswer = (answer: number, from: Element) => {
    const side = getAskedSide(answers.length, own);
    const to = portraitRefs[side].current;

    setAnswers([...answers, answer]);

    if (to) {
      setToss({
        id: answers.length,
        from,
        to,
        count: SAMPLE_ANSWERS[answer].points,
        color: axis[side].orientation.color,
      });
    }
  };

  return (
    <div className={`relative ${AMBIENT_PACE_CLASS_NAME}`}>
      <SceneStage
        toy={
          <DoubleAxisToy
            axis={axis}
            marker={marker}
            values={values}
            portraitRefs={portraitRefs}
          />
        }
        controls={
          <>
            <SampleStatement texts={statements} index={index} />
            <AnswerScale
              question={question}
              answers={NOBODY}
              people={[]}
              onAnswer={handleAnswer}
            />
          </>
        }
        line={line}
      />
      <PointThrow toss={toss} />
    </div>
  );
};
