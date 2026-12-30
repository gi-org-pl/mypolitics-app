import { Trans } from "@lingui/react/macro";
import { useRef } from "react";

import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { StartButton } from "@/components/shared/StartButton/StartButton";
import { HOW_IT_WORKS_SLUG } from "@/constants/how-it-works";
import { PATHS } from "@/constants/paths";

import type { HowItWorksClosingProps } from "./HowItWorksClosing.types";

// The end of the page, in the style of the closing band of a quiz's page.
export const HowItWorksClosing = ({ colors }: HowItWorksClosingProps) => {
  const textRef = useRef<HTMLParagraphElement>(null);

  return (
    <section className="relative isolate w-full overflow-hidden rounded-4xl bg-mp-dark-teal px-5 py-16 md:px-12 md:py-24">
      <QuizBackground
        slug={HOW_IT_WORKS_SLUG}
        colors={colors}
        mode="dark"
        textRef={textRef}
      />
      <div className="relative flex flex-col items-center gap-8 text-center">
        <p
          ref={textRef}
          className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-balance text-white md:text-[44px] md:leading-14"
        >
          <Trans>Teraz rozwiąż prawdziwy quiz</Trans>
        </p>
        <StartButton
          shape="pill"
          tone="white"
          label={<Trans>Wybierz quiz</Trans>}
          to={PATHS.quizzes}
          className="h-14 px-6 text-lg"
        />
      </div>
    </section>
  );
};
