import { Trans } from "@lingui/react/macro";

import identityLogo from "@/assets/icons/quiz-logo-tozsamosc-colour-on-dark.svg";
import { QuizFactChip } from "@/components/shared/QuizFactChip/QuizFactChip";
import { SkeletonChips } from "@/components/shared/SkeletonChips/SkeletonChips";
import { SkeletonSwap } from "@/components/shared/SkeletonSwap/SkeletonSwap";
import { StartButton } from "@/components/shared/StartButton/StartButton";
import { HERO_FACTS_CLASS_NAME } from "@/constants/hero";
import { PATHS } from "@/constants/paths";
import { HERO_ADDRESS_FORMER_QUIZ } from "@/constants/redirects";
import { useIsPageTransitionAllowed } from "@/utils/page-transition/useIsPageTransitionAllowed";
import { useHasStartedSurvey } from "@/utils/survey/session/useHasStartedSurvey";

import { FACT_WIDTHS } from "./HomeHeroIntro.constants";
import type { HomeHeroIntroProps } from "./HomeHeroIntro.types";

// The text of the hero: the quiz's logo as the page's heading, one paragraph,
// the facts and the start. The identity quiz has a logo for the dark band and
// copy of its own, the first sentence bold; another quiz has what it says of
// itself, and its name as text when it has no logo. The
// logo is an image file and the text is plain, so both paint before the
// picture behind them is drawn. The start - the white pill of the start
// button - opens the questionnaire with a view transition.
export const HomeHeroIntro = ({
  ref,
  name,
  slug,
  projectId,
  description,
  logoUrl,
  facts,
  isLoading,
}: HomeHeroIntroProps) => {
  const isIdentityQuiz = slug === HERO_ADDRESS_FORMER_QUIZ;
  const heading = isIdentityQuiz ? identityLogo : logoUrl;
  const isTransitionAllowed = useIsPageTransitionAllowed();
  const isContinue = useHasStartedSurvey(slug, projectId);

  return (
    <div
      ref={ref}
      className="flex min-w-0 flex-col items-start gap-4 lg:max-w-140"
    >
      {heading ? (
        <h1>
          <img
            src={heading}
            alt={name}
            width={278}
            height={44}
            className="h-7.5 w-auto max-w-full md:h-11"
          />
        </h1>
      ) : (
        <h1 className="font-(family-name:--font-family-poppins) text-4xl leading-11 font-bold wrap-break-word md:text-[56px] md:leading-16">
          {name}
        </h1>
      )}
      {isIdentityQuiz && (
        <p className="text-base leading-5.5 md:text-lg md:leading-6.5">
          <Trans>
            <strong>
              Najbardziej zaawansowany test poglądów politycznych.
            </strong>{" "}
            Poznaj swoją tożsamość, najbliższą ideologię, partię i porównaj ze
            znajomymi!
          </Trans>
        </p>
      )}
      {!isIdentityQuiz && description && (
        <p className="text-base leading-5.5 md:text-lg md:leading-6.5">
          {description}
        </p>
      )}
      {(isLoading || facts.length > 0) && (
        <SkeletonSwap
          isLoading={isLoading}
          skeleton={
            <SkeletonChips
              tone="dark"
              widths={FACT_WIDTHS}
              className={HERO_FACTS_CLASS_NAME}
            />
          }
        >
          <ul className={HERO_FACTS_CLASS_NAME}>
            {facts.map((fact) => (
              <QuizFactChip
                key={fact.key}
                icon={fact.icon}
                label={fact.label}
                accessibleLabel={fact.accessibleLabel}
              />
            ))}
          </ul>
        </SkeletonSwap>
      )}
      <StartButton
        shape="pill"
        tone="white"
        label={
          isContinue ? (
            <Trans>Kontynuuj quiz</Trans>
          ) : (
            <Trans>Rozpocznij quiz</Trans>
          )
        }
        isContinue={isContinue}
        to={PATHS.survey(slug)}
        viewTransition={isTransitionAllowed}
        className="mt-1 h-13 pr-5.5 pl-6 text-base"
      />
    </div>
  );
};
