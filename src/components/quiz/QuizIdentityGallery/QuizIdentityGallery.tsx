import { Trans, useLingui } from "@lingui/react/macro";
import { useMemo, useRef } from "react";

import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";

import { QuizBackground } from "../QuizBackground/QuizBackground";
import type { QuizIdentityGalleryProps } from "./QuizIdentityGallery.types";
import { QuizIdentityGalleryButtons } from "./QuizIdentityGalleryButtons/QuizIdentityGalleryButtons";
import { QuizIdentityGalleryFigure } from "./QuizIdentityGalleryFigure/QuizIdentityGalleryFigure";
import { getGalleryIdentities } from "./utils/getGalleryIdentities";
import { useGalleryScroll } from "./utils/useGalleryScroll";

// Every identity a quiz can give, so a person sees the range of results
// before starting: a row of figures on a light band that scrolls natively
// (snapping on a phone) and runs to the edges of the screen, its first figure
// in line with the page's column. From the tablet up previous and next
// buttons step through it while it overflows. A quiz without identities has
// no gallery. Shares of takers are not shown until the API reports them.
export const QuizIdentityGallery = ({
  survey,
  slug,
  colors,
}: QuizIdentityGalleryProps) => {
  const { t } = useLingui();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const identities = useMemo(
    () => getGalleryIdentities(survey.orientations),
    [survey.orientations],
  );
  const { rowRef, canGoBack, canGoForward, goBack, goForward } =
    useGalleryScroll();

  if (identities.length === 0) return null;

  return (
    <section className="relative w-full overflow-hidden py-16 md:py-28">
      <QuizBackground
        slug={slug}
        colors={colors}
        mode="light"
        textRef={headingRef}
      />
      <div className="relative space-y-10">
        <div
          className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} flex items-end justify-between gap-4`}
        >
          <h2
            ref={headingRef}
            className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
          >
            <Trans>Kim możesz być</Trans>
          </h2>
          <QuizIdentityGalleryButtons
            canGoBack={canGoBack}
            canGoForward={canGoForward}
            onBack={goBack}
            onForward={goForward}
          />
        </div>
        <div
          ref={rowRef}
          role="region"
          aria-label={t`Tożsamości quizu`}
          // A row that scrolls takes the focus, so it can be scrolled with
          // the keyboard. It is the container of its list, whose padding
          // lines the first figure up with the page column: measured on the
          // row (`cqw`), not the viewport, so a page scrollbar does not shift
          // it.
          tabIndex={0}
          className="@container w-full snap-x snap-mandatory scroll-px-[max(1rem,calc((100%-75rem)/2))] overflow-x-auto scroll-smooth [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gi-primary motion-reduce:scroll-auto md:snap-none md:scroll-px-[max(2rem,calc((100%-75rem)/2))]"
        >
          <ul className="flex w-max gap-8 px-[max(1rem,calc((100cqw-75rem)/2))] md:px-[max(2rem,calc((100cqw-75rem)/2))]">
            {identities.map((orientation) => (
              <QuizIdentityGalleryFigure
                key={orientation.id}
                orientation={orientation}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
