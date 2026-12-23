import { useRef } from "react";

import type { PressAnswer } from "@/components/results/AnswerScale/AnswerScale.types";
import { AnswerStage } from "@/components/results/AnswerStage/AnswerStage";
import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import { useSampleAnswers } from "@/utils/module-scene/samples/useSampleAnswers";
import { useSampleStatements } from "@/utils/module-scene/samples/useSampleStatements";
import { useArrival } from "@/utils/module-scene/useArrival";
import { useSceneName } from "@/utils/module-scene/useSceneName";

import { NO_POINTS } from "./TraitsScene.constants";
import { TraitToy } from "./TraitToy/TraitToy";
import { getPlayedTrait } from "./utils/getPlayedTrait";
import { getQuestionPoints } from "./utils/getQuestionPoints";
import { useTraitLine } from "./utils/useTraitLine";

interface TraitsSceneProps {
  module: ResolvedModuleOf<"traits">;
}

// One trait of the person and the ring that has to close around it: a part
// for each of its questions, full only with all the points of the question.
// One part left short and the trait is gone, as in the result, until that
// question comes round again.
export const TraitsScene = ({ module }: TraitsSceneProps) => {
  const { answers, toss, addAnswer } = useSampleAnswers();
  const partsRef = useRef<HTMLDivElement>(null);
  const hasArrived = useArrival();
  const { orientation, isEarned } = getPlayedTrait(module);
  const name = useSceneName(orientation);
  const statements = useSampleStatements()(name);
  const points = getQuestionPoints(isEarned, answers);
  const line = useTraitLine(points, answers.length > 0);
  const asked = answers.length % points.length;

  const handleAnswer: PressAnswer = (answer, from) =>
    addAnswer(answer, from, [
      {
        to: partsRef.current?.children[asked] ?? null,
        color: orientation.color,
      },
    ]);

  return (
    <AnswerStage
      toy={
        <TraitToy
          orientation={{ ...orientation, name }}
          points={hasArrived ? points : NO_POINTS}
          asked={asked}
          partsRef={partsRef}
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
