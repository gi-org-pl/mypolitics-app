import { Trans } from "@lingui/react/macro";
import { useRef, useState } from "react";

import { AnimatedHeight } from "@/components/shared/AnimatedHeight/AnimatedHeight";
import { PHONE_MEDIA_QUERY } from "@/constants/layout";
import {
  AMBIENT_PACE_CLASS_NAME,
  MOTION_AMBIENT_DURATION_MS,
} from "@/constants/motion";
import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";

import { QuizBackground } from "../QuizBackground/QuizBackground";
import { QuizStartLink } from "../QuizStartLink/QuizStartLink";
import { QuizExampleChips } from "./QuizExampleChips/QuizExampleChips";
import { QuizExamplePoster } from "./QuizExamplePoster/QuizExamplePoster";
import { EXAMPLE_ADVANCE_MS } from "./QuizExampleResults.constants";
import type { QuizExampleResultsProps } from "./QuizExampleResults.types";
import { useExampleAdvance } from "./utils/useExampleAdvance";

// The example results of a quiz's landing page: real results of the quiz,
// computed from random answer sets seeded by the quiz's slug and drawn by the
// result modules, on a light band. The examples move on by themselves until
// the person picks one, holding still while the pointer or the focus is on
// them; a new one comes in with a fade, and the height around it changes
// smoothly. The page's primary action stands under the poster. With no
// example there is nothing to show, so there is no section; a single one needs
// no chips.
export const QuizExampleResults = ({
  examples,
  slug,
  colors,
  start,
  heading,
}: QuizExampleResultsProps) => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [isPointerIn, setIsPointerIn] = useState(false);
  const [isFocusIn, setIsFocusIn] = useState(false);
  const { index: activeIndex, pick } = useExampleAdvance(
    examples.length,
    EXAMPLE_ADVANCE_MS,
    isPointerIn || isFocusIn,
  );
  const isPhone = useMediaQuery(PHONE_MEDIA_QUERY);
  const active = examples[activeIndex] ?? examples[0];

  if (active === undefined) return null;

  return (
    <section className="relative w-full overflow-hidden py-16 md:py-28">
      <QuizBackground
        slug={slug}
        colors={colors}
        mode="light"
        textRef={headingRef}
      />
      <div
        className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} flex flex-col items-center gap-8 md:gap-10`}
      >
        <h2
          ref={headingRef}
          className="text-center font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
        >
          {heading ?? <Trans>Tak może wyglądać Twój wynik</Trans>}
        </h2>
        <div
          className="flex w-full flex-col items-center gap-8 md:gap-10"
          onPointerEnter={() => setIsPointerIn(true)}
          onPointerLeave={() => setIsPointerIn(false)}
          onFocus={() => setIsFocusIn(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsFocusIn(false);
            }
          }}
        >
          {examples.length > 1 && (
            <QuizExampleChips
              examples={examples}
              activeIndex={activeIndex}
              onSelect={pick}
            />
          )}
          <AnimatedHeight durationMs={MOTION_AMBIENT_DURATION_MS}>
            <div
              data-testid="quiz-example-poster"
              className={`flex w-full justify-center ${AMBIENT_PACE_CLASS_NAME}`}
            >
              <QuizExamplePoster resolved={active.resolved} isPhone={isPhone} />
            </div>
          </AnimatedHeight>
        </div>
        {start && <QuizStartLink start={start} />}
      </div>
    </section>
  );
};
