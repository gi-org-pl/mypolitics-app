import { Trans } from "@lingui/react/macro";

import pauseIcon from "@/assets/icons/pause.svg";
import playIcon from "@/assets/icons/play.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { setMotionPaused } from "@/utils/motion/setMotionPaused";
import { useIsMotionPaused } from "@/utils/motion/useIsMotionPaused";
import { usePrefersReducedMotion } from "@/utils/motion/usePrefersReducedMotion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

// A text button beside the heading of a section whose cards move by
// themselves: it stops all of that movement on every page and remembers it,
// then starts it again (WCAG 2.2.2 - the movement goes on for longer than
// 5 s next to other content). Where nothing moves - under reduced motion,
// and in the prerender - there is nothing to stop, so it is not there; it
// is no taller than the heading beside it, so it moves nothing when it
// comes. Below 360 px there is no room for its words beside the heading:
// the icon stays, and the words are left for assistive technology.
export const MotionPauseButton = () => {
  const isReducedMotion = usePrefersReducedMotion();
  const isPaused = useIsMotionPaused();

  if (isReducedMotion) return null;

  return (
    <button
      type="button"
      onClick={() => setMotionPaused(!isPaused)}
      className={`flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-sm px-1.5 text-sm leading-4.5 font-bold text-gi-primary underline underline-offset-2 hover:text-gi-primary-hover ${FOCUS_CLASS_NAME}`}
    >
      <span
        aria-hidden="true"
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain`}
        style={getIconMaskStyle(isPaused ? playIcon : pauseIcon)}
      />
      <span className="max-[360px]:sr-only">
        {isPaused ? <Trans>Wznów ruch</Trans> : <Trans>Zatrzymaj ruch</Trans>}
      </span>
    </button>
  );
};
