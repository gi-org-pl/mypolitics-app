import { useRef } from "react";

import type { PressAnswer } from "@/components/results/AnswerScale/AnswerScale.types";
import { AnswerStage } from "@/components/results/AnswerStage/AnswerStage";
import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import { getOwnValue } from "@/utils/module-scene/getOwnValue";
import { addAnswers } from "@/utils/module-scene/samples/addAnswers";
import { toShares } from "@/utils/module-scene/samples/toShares";
import { useSampleAnswers } from "@/utils/module-scene/samples/useSampleAnswers";
import { useSampleStatements } from "@/utils/module-scene/samples/useSampleStatements";
import { useArrival } from "@/utils/module-scene/useArrival";
import { useSceneName } from "@/utils/module-scene/useSceneName";

import { SingleAxisToy } from "./SingleAxisToy/SingleAxisToy";
import { usePointsLine } from "./utils/usePointsLine";

interface SingleAxisSceneProps {
  module: ResolvedModuleOf<"single_axis">;
}

// The bar of one orientation, to fill: every answer to a sample statement
// adds what it gave to what it could give. The one the bar is about rides on
// its end and passes the reference line of the author, where the title of
// the module takes its colour.
export const SingleAxisScene = ({
  module: { entry, marker },
}: SingleAxisSceneProps) => {
  const { answers, toss, addAnswer } = useSampleAnswers();
  const riderRef = useRef<HTMLDivElement>(null);
  const hasArrived = useArrival();
  const { orientation } = entry;
  const own = getOwnValue(entry);
  const name = useSceneName(orientation);
  const statements = useSampleStatements()(name);
  const line = usePointsLine({ orientation, own, marker, answers });
  const value = hasArrived ? addAnswers(own, toShares(answers)) : 0;

  const handleAnswer: PressAnswer = (answer, from) =>
    addAnswer(answer, from, [
      { to: riderRef.current, color: orientation.color },
    ]);

  return (
    <AnswerStage
      toy={
        <SingleAxisToy
          entry={{ orientation, value }}
          marker={marker}
          riderRef={riderRef}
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
