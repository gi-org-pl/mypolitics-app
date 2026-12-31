import { Trans } from "@lingui/react/macro";
import { useRef } from "react";

import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { HERO_CLASS_NAME } from "@/constants/hero";
import { HOME_HERO_COLORS } from "@/constants/home";
import { HOW_IT_WORKS_SLUG } from "@/constants/how-it-works";

// The first section of the page: the band of the home page and of /edu, with
// nothing but the title on its pattern.
export const HowItWorksHero = () => {
  const textRef = useRef<HTMLHeadingElement>(null);

  return (
    <section className={HERO_CLASS_NAME}>
      <QuizBackground
        slug={HOW_IT_WORKS_SLUG}
        colors={HOME_HERO_COLORS}
        mode="dark"
        textRef={textRef}
      />
      <div className="relative px-5 py-16 md:px-12 md:py-24">
        <h1
          ref={textRef}
          className="font-(family-name:--font-family-poppins) text-4xl leading-11 font-bold md:text-[56px] md:leading-16 lg:max-w-160"
        >
          <Trans>Jak działa algorytm myPolitics</Trans>
        </h1>
      </div>
    </section>
  );
};
