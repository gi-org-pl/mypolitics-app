import { Trans } from "@lingui/react/macro";
import { useRef } from "react";

import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";

import { QuizBackground } from "../QuizBackground/QuizBackground";
import { QuizStartLink } from "../QuizStartLink/QuizStartLink";
import type { QuizClosingBandProps } from "./QuizClosingBand.types";

// The end of the landing page, in the style of the quiz band: the generated
// background in dark mode with the tinted base, one line and the second
// action, white.
export const QuizClosingBand = ({
  slug,
  colors,
  start,
}: QuizClosingBandProps) => {
  const textRef = useRef<HTMLParagraphElement>(null);

  return (
    <section className="relative w-full overflow-hidden bg-mp-dark-teal py-20 md:py-28">
      <QuizBackground
        slug={slug}
        colors={colors}
        mode="dark"
        textRef={textRef}
      />
      <div
        className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} flex flex-col items-center gap-8 text-center`}
      >
        <p
          ref={textRef}
          className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-white md:text-[44px] md:leading-14"
        >
          <Trans>Poznaj lepiej siebie i innych</Trans>
        </p>
        <QuizStartLink start={start} appearance="light" />
      </div>
    </section>
  );
};
