import { useRef } from "react";

import type { PressAnswer } from "@/components/results/AnswerScale/AnswerScale.types";
import { AnswerStage } from "@/components/results/AnswerStage/AnswerStage";
import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import { UNTOUCHED_VALUES } from "@/constants/module-scene";
import { answerValues } from "@/utils/module-scene/axis/answerValues";
import { getOwnValue } from "@/utils/module-scene/getOwnValue";
import { useSampleAnswers } from "@/utils/module-scene/samples/useSampleAnswers";
import { useArrival } from "@/utils/module-scene/useArrival";

import { MultiAxisToy } from "./MultiAxisToy/MultiAxisToy";
import { getAskedAxis } from "./utils/getAskedAxis";
import { useAxisLine } from "./utils/useAxisLine";
import { useAxisStatements } from "./utils/useAxisStatements";
import { usePlayedAxes } from "./utils/usePlayedAxes";

interface MultiAxisSceneProps {
  module: ResolvedModuleOf<"multi_axis">;
}

// Several axes at once, each with questions of its own: the statements ask
// about one axis after another, and an answer moves only the bar it is
// about while the others stand still.
export const MultiAxisScene = ({
  module: { groups, marker, axisScale },
}: MultiAxisSceneProps) => {
  const { answers, toss, addAnswer } = useSampleAnswers();
  const listRef = useRef<HTMLUListElement>(null);
  const hasArrived = useArrival();
  const axes = usePlayedAxes(groups);
  const own = axes.map(({ start, end }) => ({
    start: getOwnValue(start),
    end: getOwnValue(end),
  }));
  const statements = useAxisStatements(axes, own);
  const line = useAxisLine(axes, answers.length);
  const values = own.map((value, place) =>
    hasArrived
      ? answerValues(
          value,
          answers.filter((_, index) => index % axes.length === place),
        )
      : UNTOUCHED_VALUES,
  );

  const handleAnswer: PressAnswer = (answer, from) => {
    const { place, side } = getAskedAxis(answers.length, own);
    const row = listRef.current?.children[place];

    addAnswer(answer, from, [
      {
        to: row?.querySelector(`[data-end=${side}]`) ?? null,
        color: axes[place][side].orientation.color,
      },
    ]);
  };

  return (
    <AnswerStage
      toy={
        <MultiAxisToy
          axes={axes}
          values={values}
          marker={marker}
          axisScale={axisScale}
          listRef={listRef}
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
