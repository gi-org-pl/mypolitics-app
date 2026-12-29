import { useRef } from "react";

import type { PressAnswer } from "@/components/results/AnswerScale/AnswerScale.types";
import { AnswerStage } from "@/components/results/AnswerStage/AnswerStage";
import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import { getClosestEntry } from "@/utils/module-scene/getClosestEntry";
import { getOwnValue } from "@/utils/module-scene/getOwnValue";
import { addAnswers } from "@/utils/module-scene/samples/addAnswers";
import { toShares } from "@/utils/module-scene/samples/toShares";
import { useSampleAnswers } from "@/utils/module-scene/samples/useSampleAnswers";
import { useSampleStatements } from "@/utils/module-scene/samples/useSampleStatements";
import { useArrival } from "@/utils/module-scene/useArrival";
import { useSceneName } from "@/utils/module-scene/useSceneName";

import { MATCH_POINT_COLOR } from "./ArchetypeScene.constants";
import { ArchetypeToy } from "./ArchetypeToy/ArchetypeToy";
import { useMatchLine } from "./utils/useMatchLine";

interface ArchetypeSceneProps {
  module: ResolvedModuleOf<"archetype">;
}

// The closest identity of the person, who shows up only once enough answers
// are shared: a question mark below a partial match, the character in its
// ring from there up, and the ring closing on it.
export const ArchetypeScene = ({
  module: { entries, lowMatch },
}: ArchetypeSceneProps) => {
  const { answers, toss, addAnswer } = useSampleAnswers();
  const portraitRef = useRef<HTMLDivElement>(null);
  const hasArrived = useArrival();
  const closest = getClosestEntry(entries);
  const { orientation } = closest;
  const name = useSceneName(orientation);
  const statements = useSampleStatements()(name);
  const value = addAnswers(getOwnValue(closest), toShares(answers));
  const line = useMatchLine(value, answers.length > 0);

  const handleAnswer: PressAnswer = (answer, from) =>
    addAnswer(answer, from, [
      { to: portraitRef.current, color: MATCH_POINT_COLOR },
    ]);

  return (
    <AnswerStage
      toy={
        <ArchetypeToy
          orientation={orientation}
          name={name}
          value={hasArrived ? value : 0}
          lowMatch={lowMatch}
          portraitRef={portraitRef}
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
