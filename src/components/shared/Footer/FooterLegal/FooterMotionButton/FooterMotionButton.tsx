import { useLingui } from "@lingui/react/macro";
import { matchPath, useLocation } from "react-router";

import pauseIcon from "@/assets/icons/pause.svg";
import playIcon from "@/assets/icons/play.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { FOOTER_LINK_CLASS_NAME } from "@/constants/layout";
import { LOOPING_MOTION_ROUTES } from "@/constants/looping-motion";
import { useHasLoopingMotion } from "@/utils/looping-motion/useHasLoopingMotion";
import { setMotionPaused } from "@/utils/motion/setMotionPaused";
import { useIsMotionReduced } from "@/utils/motion/useIsMotionReduced";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { FooterMotionPlace } from "./FooterMotionPlace/FooterMotionPlace";

// The stop-motion button: the one place that stops all movement of the site
// and starts it again, among the links of the footer and in their style
// (WCAG 2.2.2). It is there on every page where something moves by itself,
// also for a person whose browser asks for less movement: they see that it is
// off and can turn it on. Where nothing would move it is left out. A page that
// is known to move holds its place until it does (`FooterMotionPlace`).
export const FooterMotionButton = () => {
  const { t } = useLingui();
  const { pathname } = useLocation();
  const hasLoopingMotion = useHasLoopingMotion();
  const isReduced = useIsMotionReduced();

  if (!hasLoopingMotion) {
    const isExpected = LOOPING_MOTION_ROUTES.some((route) =>
      matchPath(route, pathname),
    );

    return isExpected ? <FooterMotionPlace /> : null;
  }

  return (
    <button
      type="button"
      className={`cursor-pointer gap-1.5 ${FOOTER_LINK_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      onClick={() => setMotionPaused(!isReduced)}
    >
      <span
        aria-hidden="true"
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3.5 mask-contain`}
        style={getIconMaskStyle(isReduced ? playIcon : pauseIcon)}
      />
      {isReduced ? t`Wznów ruch` : t`Zatrzymaj ruch`}
    </button>
  );
};
