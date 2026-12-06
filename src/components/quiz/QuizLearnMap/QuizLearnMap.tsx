import { useLingui } from "@lingui/react/macro";

import { CompassMap } from "@/components/shared/CompassMap/CompassMap";
import {
  QUIZ_LEARN_LOOP_REST_MS,
  QUIZ_LEARN_MOVE_CLASS_NAME,
  QUIZ_LEARN_STEP_MS,
} from "@/constants/quiz-landing";
import { useInViewOnce } from "@/utils/dom/useInViewOnce";
import { useAutoStep } from "@/utils/motion/useAutoStep";

import { QuizLearnStage } from "../QuizLearnStage/QuizLearnStage";
import { MAP_ANSWERS, MAP_POINTS } from "./QuizLearnMap.constants";
import type { QuizLearnMapProps } from "./QuizLearnMap.types";
import { QuizLearnMapAnswer } from "./QuizLearnMapAnswer/QuizLearnMapAnswer";
import { getMapPosition } from "./utils/getMapPosition";

// The map of views: answers come in one by one and each throws the dot far
// across the real map, leaving its trail; with the last one the dot settles
// near the middle with its halo, no quadrant is filled, and the module's name
// of the middle appears. Played in a loop once half of it has been on screen,
// resting on the last frame between runs; under reduced motion the last frame
// is drawn at once.
export const QuizLearnMap = ({
  quadrants,
  centreLabel,
  isPlaying,
}: QuizLearnMapProps) => {
  const { t } = useLingui();
  const [stageRef, isSeen] = useInViewOnce<HTMLDivElement>();
  const step = useAutoStep(
    MAP_POINTS.length,
    QUIZ_LEARN_STEP_MS,
    !(isPlaying ?? isSeen),
    QUIZ_LEARN_LOOP_REST_MS,
  );
  const isLast = step === MAP_POINTS.length - 1;

  return (
    <QuizLearnStage
      ref={stageRef}
      label={t`Odpowiedzi przesuwają kropkę po mapie poglądów, aż stanie blisko środka mapy.`}
    >
      <div className="grid w-full grid-cols-[1fr_1.25fr] items-center gap-4 md:gap-8">
        <ol className="flex flex-col gap-2.5 md:gap-3">
          {MAP_ANSWERS.map((answer, index) => (
            <QuizLearnMapAnswer
              key={`${answer.color}-${answer.widthClassName}`}
              {...answer}
              isShown={step > index}
            />
          ))}
        </ol>
        <div className="flex flex-col items-center gap-3">
          <div className="w-full rounded-2xl bg-white p-1.5">
            <CompassMap
              quadrants={quadrants}
              position={getMapPosition(MAP_POINTS[step])}
              trail={MAP_POINTS.slice(0, step + 1)}
            />
          </div>
          <span
            data-shown={isLast}
            className={`rounded-full bg-gi-primary px-4 py-2 text-base leading-none font-bold text-white ${QUIZ_LEARN_MOVE_CLASS_NAME} ${isLast ? "scale-100 opacity-100" : "scale-60 opacity-0"}`}
          >
            {centreLabel}
          </span>
        </div>
      </div>
    </QuizLearnStage>
  );
};
