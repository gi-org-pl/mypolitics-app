import { Button } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import { Suspense, useId } from "react";
import { Link } from "react-router";

import arrowIcon from "@/assets/icons/arrow-right.svg";
import { ErrorBoundary } from "@/components/shared/ErrorBoundary/ErrorBoundary";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { FORCED_COLORS_BORDER_CLASS_NAME } from "@/constants/forced-colors";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { useIsNearViewOnce } from "@/utils/dom/useIsNearViewOnce";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import {
  ILLUSTRATION_CARD_CLASS_NAME,
  LazyHomeEditorIllustration,
} from "./HomeEditorPromo.constants";
import type { HomeEditorPromoProps } from "./HomeEditorPromo.types";

// The editor's section of the home page: an ash block with its heading, one
// line on what the editor is for and the link to the editor's landing page,
// as a button, beside a white
// card where the editor's own drag and drop plays in a loop. On a phone the
// card comes between the line and the button, which is as wide as the block.
// The text and the button are there at once; the illustration is loaded
// when the block comes near the screen, into a card that already has its
// size. If it cannot be loaded, the card stays empty.
export const HomeEditorPromo = ({ to }: HomeEditorPromoProps) => {
  const { t } = useLingui();
  const headingId = useId();
  const [cardRef, isNear] = useIsNearViewOnce<HTMLDivElement>();

  return (
    <section
      aria-labelledby={headingId}
      className="grid w-full grid-cols-1 gap-4 rounded-4xl bg-gi-ash p-4 md:gap-6 md:p-8 lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)] lg:gap-x-12 lg:px-12 lg:py-10"
    >
      <div className="flex flex-col gap-2 md:gap-3 lg:self-end">
        <h2
          id={headingId}
          className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
        >
          {t`Zrób własny quiz`}
        </h2>
        <p className="text-base leading-5.5 text-gi-dark-gray md:text-lg md:leading-6.5">
          <Trans>
            Twoje pytania, Twoje wyniki - dla klasy, organizacji albo znajomych.
            Bez kodu.
          </Trans>
        </p>
      </div>
      <div
        ref={cardRef}
        data-testid="home-editor-card"
        className={`${ILLUSTRATION_CARD_CLASS_NAME} lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center`}
      >
        {isNear && (
          <ErrorBoundary>
            <Suspense fallback={null}>
              <LazyHomeEditorIllustration />
            </Suspense>
          </ErrorBoundary>
        )}
      </div>
      <Button
        asChild
        type="primary"
        variant="primary"
        className={`h-13 w-full gap-3 pr-5.5 pl-6 text-base leading-none font-bold lg:w-auto lg:self-start lg:justify-self-start ${FORCED_COLORS_BORDER_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      >
        <Link to={to}>
          <Trans>Zobacz, jak to działa</Trans>
          <span
            aria-hidden="true"
            className={`${BUTTON_ICON_MASK_CLASS_NAME} h-3.5 w-4 mask-contain`}
            style={getIconMaskStyle(arrowIcon)}
          />
        </Link>
      </Button>
    </section>
  );
};
