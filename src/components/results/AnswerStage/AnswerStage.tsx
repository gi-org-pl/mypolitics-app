import { AnswerScale } from "@/components/results/AnswerScale/AnswerScale";
import { PointThrow } from "@/components/results/PointThrow/PointThrow";
import { SampleStatement } from "@/components/results/SampleStatement/SampleStatement";
import { SceneStage } from "@/components/results/SceneStage/SceneStage";
import { AMBIENT_PACE_CLASS_NAME } from "@/constants/motion";
import { useSampleQuestion } from "@/utils/module-scene/samples/useSampleQuestion";

import { NOBODY } from "./AnswerStage.constants";
import type { AnswerStageProps } from "./AnswerStage.types";

// A scene that is answered: one sample statement after another on the scale
// of the questionnaire, each answer throwing its points into the module.
export const AnswerStage = ({
  toy,
  statements,
  answered,
  line,
  toss,
  onAnswer,
}: AnswerStageProps) => {
  const index = answered % statements.length;
  const question = useSampleQuestion(statements[index]);

  return (
    <div className={`relative ${AMBIENT_PACE_CLASS_NAME}`}>
      <SceneStage
        toy={toy}
        controls={
          <>
            <SampleStatement texts={statements} index={index} />
            <AnswerScale
              question={question}
              answers={NOBODY}
              people={[]}
              onAnswer={onAnswer}
            />
          </>
        }
        line={line}
      />
      <PointThrow toss={toss} />
    </div>
  );
};
