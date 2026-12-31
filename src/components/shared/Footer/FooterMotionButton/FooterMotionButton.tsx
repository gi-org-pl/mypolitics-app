import { useLingui } from "@lingui/react/macro";

import pauseIcon from "@/assets/icons/pause.svg";
import playIcon from "@/assets/icons/play.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { FOOTER_ITEM_CLASS_NAME } from "@/constants/layout";
import { setMotionPaused } from "@/utils/motion/setMotionPaused";
import { useIsMotionReduced } from "@/utils/motion/useIsMotionReduced";
import { useIsHydrated } from "@/utils/router/useIsHydrated";

import { FooterMotionLabel } from "./FooterMotionLabel/FooterMotionLabel";

// The stop-motion button: the one place that stops all movement of the site
// and starts it again, among the items of the footer and in their style
// (WCAG 2.2.2). It is on every page, also where nothing moves: the choice is
// one for the whole site, and a person finds it where they saw it last.
//
// The prerendered page does not know the state of movement, so it carries both
// labels and the stylesheet shows the right one from the first paint. The app
// then keeps only that one.
export const FooterMotionButton = () => {
  const { t } = useLingui();
  const isHydrated = useIsHydrated();
  const isReduced = useIsMotionReduced();

  return (
    <button
      type="button"
      className={`cursor-pointer text-left ${FOOTER_ITEM_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      onClick={() => setMotionPaused(!isReduced)}
    >
      {(!isHydrated || !isReduced) && (
        <FooterMotionLabel icon={pauseIcon} className="motion-reduce:hidden">
          {t`Zatrzymaj ruch`}
        </FooterMotionLabel>
      )}
      {(!isHydrated || isReduced) && (
        <FooterMotionLabel icon={playIcon} className="motion-safe:hidden">
          {t`Wznów ruch`}
        </FooterMotionLabel>
      )}
    </button>
  );
};
