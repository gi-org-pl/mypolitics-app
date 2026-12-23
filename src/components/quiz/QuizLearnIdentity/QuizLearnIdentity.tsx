import { useLingui } from "@lingui/react/macro";

import { RankedRow } from "@/components/results/RankedRow/RankedRow";
import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import {
  QUIZ_LEARN_LOOP_REST_MS,
  QUIZ_LEARN_MOVE_CLASS_NAME,
  QUIZ_LEARN_STEP_MS,
} from "@/constants/quiz-landing";
import { useInViewOnce } from "@/utils/dom/useInViewOnce";
import { useAutoStep } from "@/utils/motion/useAutoStep";

import { QuizLearnStage } from "../QuizLearnStage/QuizLearnStage";
import {
  IDENTITY_EXAMPLE_MATCH,
  IDENTITY_PIECES,
  IDENTITY_STEP_COUNT,
} from "./QuizLearnIdentity.constants";
import type { QuizLearnIdentityProps } from "./QuizLearnIdentity.types";
import { QuizLearnIdentityPiece } from "./QuizLearnIdentityPiece/QuizLearnIdentityPiece";

// The identity: three pieces in the quiz's colours come together, the
// identity's avatar appears in their place, then its name with its match on
// the real row of a ranking. Played in a loop once half of it has been on
// screen, resting on the last frame between runs; under reduced motion the
// last frame is drawn at once.
export const QuizLearnIdentity = ({
  orientation,
  palette,
  isPlaying,
}: QuizLearnIdentityProps) => {
  const { t } = useLingui();
  const [stageRef, isSeen] = useInViewOnce<HTMLDivElement>();
  const step = useAutoStep(
    IDENTITY_STEP_COUNT,
    QUIZ_LEARN_STEP_MS,
    !(isPlaying ?? isSeen),
    QUIZ_LEARN_LOOP_REST_MS,
  );

  return (
    <QuizLearnStage
      ref={stageRef}
      label={t`Kawałki w kolorach quizu składają się w awatar tożsamości, a pod nim pojawia się jej nazwa i dopasowanie.`}
    >
      <div className="flex w-full flex-col items-center gap-4 md:gap-5">
        <div className="relative flex size-32 items-center justify-center md:size-40">
          {IDENTITY_PIECES.map((piece, index) => (
            <QuizLearnIdentityPiece
              key={`${piece.x}-${piece.y}`}
              piece={piece}
              color={palette[index % palette.length]}
              isGathered={step >= 1}
            />
          ))}
          <span
            data-shown={step >= 2}
            className={`${QUIZ_LEARN_MOVE_CLASS_NAME} ${step >= 2 ? "scale-100 opacity-100" : "scale-60 opacity-0"}`}
          >
            <OrientationAvatar
              imageUrl={orientation.imageUrl}
              avatar={orientation.avatar}
              color={orientation.color}
              size="hero"
            />
          </span>
        </div>
        <div
          data-shown={step >= 3}
          className={`w-full max-w-80 rounded-2xl bg-white p-4 ${QUIZ_LEARN_MOVE_CLASS_NAME} ${step >= 3 ? "opacity-100" : "translate-y-3 opacity-0"}`}
        >
          <RankedRow
            entry={{
              orientation,
              value: step >= 3 ? IDENTITY_EXAMPLE_MATCH : 0,
            }}
            isHeading
          />
        </div>
      </div>
    </QuizLearnStage>
  );
};
