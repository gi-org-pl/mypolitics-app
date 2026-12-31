import { Trans } from "@lingui/react/macro";
import { useId } from "react";

import { getHolidayAxes } from "@/utils/how-it-works/getHolidayAxes";

import { HowItWorksScene } from "../HowItWorksScene/HowItWorksScene";
import { SceneStage } from "../SceneStage/SceneStage";
import { CompassQuestion } from "./CompassQuestion/CompassQuestion";
import { COMPASS_QUESTION_COUNT } from "./CompassScene.constants";
import type { CompassSceneProps } from "./CompassScene.types";
import { HolidayCompass } from "./HolidayCompass/HolidayCompass";

// From two axes to a point on the map. The first question moves the point to
// the sides, the second one up and down.
export const CompassScene = ({
  quiz,
  answers,
  result,
  isOwn,
  onChange,
}: CompassSceneProps) => {
  const headingId = useId();
  const [horizontal, vertical] = getHolidayAxes(result);

  return (
    <HowItWorksScene
      headingId={headingId}
      title={<Trans>Dwie osie tworzą kompas</Trans>}
      sentence={
        <Trans>Jedna oś przesuwa punkt w bok, a druga w górę albo w dół.</Trans>
      }
      control={
        <ul className="flex flex-col gap-4 lg:gap-6">
          {quiz.questions.slice(0, COMPASS_QUESTION_COUNT).map((question) => (
            <li key={question.id}>
              <CompassQuestion
                question={question}
                answers={answers}
                onChange={(step) => onChange(question.id, step)}
              />
            </li>
          ))}
        </ul>
      }
    >
      <SceneStage isOwn={isOwn}>
        <div className="mx-auto w-full max-w-md">
          <HolidayCompass horizontal={horizontal} vertical={vertical} />
        </div>
      </SceneStage>
    </HowItWorksScene>
  );
};
