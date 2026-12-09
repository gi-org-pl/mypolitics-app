import { useLingui } from "@lingui/react/macro";

import { RankedRow } from "@/components/results/RankedRow/RankedRow";
import {
  QUIZ_LEARN_COMPARISON_STEP_MS,
  QUIZ_LEARN_LOOP_REST_MS,
  QUIZ_LEARN_MOVE_CLASS_NAME,
} from "@/constants/quiz-landing";
import { useInViewOnce } from "@/utils/dom/useInViewOnce";
import { useAutoStep } from "@/utils/motion/useAutoStep";
import { useCountUp } from "@/utils/motion/useCountUp";

import { QuizLearnStage } from "../QuizLearnStage/QuizLearnStage";
import {
  COMPARISON_COUNT_MS,
  COMPARISON_EXAMPLE_AGREEMENT,
  COMPARISON_STEP_COUNT,
  COMPARISON_TRACKS,
} from "./QuizLearnComparison.constants";
import type { QuizLearnComparisonProps } from "./QuizLearnComparison.types";
import { QuizLearnComparisonTrack } from "./QuizLearnComparisonTrack/QuizLearnComparisonTrack";

// The comparison with friends: three people's markers walk towards each
// other along two axes, keeping their order and apart, and then the agreement
// with a friend counts up on the real row of a ranking. Played in a loop once
// half of it has been on screen, resting on the last frame between runs;
// under reduced motion the last frame is drawn at once, with the agreement in
// full.
export const QuizLearnComparison = ({
  people,
  friend,
  isPlaying,
}: QuizLearnComparisonProps) => {
  const { t } = useLingui();
  const [stageRef, isSeen] = useInViewOnce<HTMLDivElement>();
  const step = useAutoStep(
    COMPARISON_STEP_COUNT,
    QUIZ_LEARN_COMPARISON_STEP_MS,
    !(isPlaying ?? isSeen),
    QUIZ_LEARN_LOOP_REST_MS,
  );
  const isAgreementShown = step >= COMPARISON_STEP_COUNT - 1;
  const agreement = useCountUp(
    COMPARISON_EXAMPLE_AGREEMENT,
    isAgreementShown,
    COMPARISON_COUNT_MS,
  );
  const walked = Math.min(step, COMPARISON_STEP_COUNT - 2);

  return (
    <QuizLearnStage
      ref={stageRef}
      label={t`Ty i dwoje znajomych zbliżacie się na dwóch osiach, a potem widać, w ilu procentach się zgadzacie.`}
    >
      <div className="flex w-full flex-col gap-6 md:gap-8">
        {COMPARISON_TRACKS.map((track) => (
          <QuizLearnComparisonTrack
            key={track[0].join("-")}
            people={people}
            positions={track[walked]}
          />
        ))}
        {/* The count moves the fill frame by frame, so the fill's own
            transition is switched off. */}
        <div
          data-shown={isAgreementShown}
          className={`rounded-2xl bg-white p-4 [&_*]:transition-none! ${QUIZ_LEARN_MOVE_CLASS_NAME} ${isAgreementShown ? "opacity-100" : "translate-y-3 opacity-0"}`}
        >
          <RankedRow
            entry={{ orientation: friend, value: agreement }}
            prefix={t`Zgodność`}
          />
        </div>
      </div>
    </QuizLearnStage>
  );
};
