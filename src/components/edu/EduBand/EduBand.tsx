import { useRef } from "react";

import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { QuizLandingBandTitle } from "@/components/quiz/QuizLandingBand/QuizLandingBandTitle/QuizLandingBandTitle";
import { QuizFactChip } from "@/components/shared/QuizFactChip/QuizFactChip";
import { HOME_HERO_COLORS } from "@/constants/home";
import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";

import type { EduBandProps } from "./EduBand.types";

// The top of a page of the educational section in the look of a quiz's
// landing band: the title and the facts on a generated background in the
// myPolitics blues, dark, at least 320 px tall on a phone and 400 px from
// the tablet up; one line between them, and under them the page's one action
// when it has one.
export const EduBand = ({ slug, title, lead, facts, action }: EduBandProps) => {
  const textRef = useRef<HTMLDivElement>(null);

  return (
    <section className="relative w-full overflow-hidden bg-mp-dark-teal">
      <QuizBackground
        slug={slug}
        colors={HOME_HERO_COLORS}
        mode="dark"
        textRef={textRef}
      />
      <div
        className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} flex min-h-80 items-center pt-6 pb-10 md:min-h-100 md:pt-14 md:pb-16`}
      >
        <div
          ref={textRef}
          className="flex min-w-0 flex-col items-start gap-6 md:max-w-160"
        >
          <QuizLandingBandTitle name={title} />
          <p className="text-base leading-5.5 text-white md:text-lg md:leading-6.5">
            {lead}
          </p>
          <ul className="flex flex-wrap gap-2">
            {facts.map((fact) => (
              <QuizFactChip
                key={fact.key}
                icon={fact.icon}
                label={fact.label}
              />
            ))}
          </ul>
          {action}
        </div>
      </div>
    </section>
  );
};
