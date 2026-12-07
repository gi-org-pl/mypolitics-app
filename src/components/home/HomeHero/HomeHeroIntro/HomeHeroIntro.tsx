import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import playIcon from "@/assets/icons/play.svg";
import logo from "@/assets/icons/quiz-logo-tozsamosc-colour-on-dark.svg";
import { QuizFactChip } from "@/components/shared/QuizFactChip/QuizFactChip";
import { FOCUS_ON_DARK_CLASS_NAME } from "@/constants/focus";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { PATHS } from "@/constants/paths";
import { useIsPageTransitionAllowed } from "@/utils/page-transition/useIsPageTransitionAllowed";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { HomeHeroIntroProps } from "./HomeHeroIntro.types";

// The text of the hero: the quiz's "Tożsamość" logo as the page's heading,
// one paragraph with its first sentence bold, the facts and the start. The
// logo is an image file and the text is plain, so both paint before the
// picture behind them is drawn. The start opens the questionnaire with a view
// transition.
export const HomeHeroIntro = ({
  ref,
  name,
  slug,
  facts,
}: HomeHeroIntroProps) => {
  const isTransitionAllowed = useIsPageTransitionAllowed();

  return (
    <div
      ref={ref}
      className="flex min-w-0 flex-col items-start gap-4 lg:max-w-140"
    >
      <h1>
        <img
          src={logo}
          alt={name}
          width={278}
          height={44}
          className="h-7.5 w-auto max-w-full md:h-11"
        />
      </h1>
      <p className="text-base leading-5.5 md:text-lg md:leading-6.5">
        <Trans>
          <strong>Najbardziej zaawansowany test poglądów politycznych.</strong>{" "}
          Poznaj swoją tożsamość, najbliższą ideologię, partię i porównaj ze
          znajomymi!
        </Trans>
      </p>
      {facts.length > 0 && (
        <ul className="flex flex-wrap gap-1.5 md:gap-2">
          {facts.map((fact) => (
            <QuizFactChip
              key={fact.key}
              icon={fact.icon}
              label={fact.label}
              accessibleLabel={fact.accessibleLabel}
            />
          ))}
        </ul>
      )}
      <Button
        asChild
        type="outlined"
        variant="primary"
        className={`mt-1 h-13 gap-3 border border-white bg-white pr-5.5 pl-6 text-base leading-none font-bold text-gi-primary hover:bg-gi-ash ${FOCUS_ON_DARK_CLASS_NAME}`}
      >
        <Link to={PATHS.survey(slug)} viewTransition={isTransitionAllowed}>
          <Trans>Rozpocznij quiz</Trans>
          <span
            aria-hidden="true"
            className={`${ICON_MASK_CLASS_NAME} h-4 w-3.5 mask-contain forced-colors:bg-[color:LinkText]`}
            style={getIconMaskStyle(playIcon)}
          />
        </Link>
      </Button>
    </div>
  );
};
