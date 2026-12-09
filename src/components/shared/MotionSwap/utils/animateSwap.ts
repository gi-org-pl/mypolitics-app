import { fadeIn } from "@/utils/transition/fadeIn";
import { fadeOut } from "@/utils/transition/fadeOut";
import { getFadeTargets } from "@/utils/transition/getFadeTargets";
import { slideFrom } from "@/utils/transition/slideFrom";

import { KEPT_PART_SELECTOR } from "../MotionSwap.constants";

const getMotionId = (element: HTMLElement) => element.dataset.motionId ?? "";

// Moves one view out and the next one in, once both are laid out: the
// leaving view fades out where it stands; the parts of the new view fade in,
// but a part drawn in both views (`KEPT_PART_SELECTOR`, by the same id)
// travels from where it was seen to its new place instead, and its old copy
// is hidden at once. The travel is measured after everything else of this
// change has been laid out - after the scroll has been settled for it - so
// that it starts where the part was seen; a part that comes from further
// away than a window's height fades in instead.
export const animateSwap = (
  entering: HTMLElement,
  leaving: HTMLElement | undefined,
): void => {
  const leavingParts = new Map<string, HTMLElement>(
    Array.from(
      leaving?.querySelectorAll<HTMLElement>(KEPT_PART_SELECTOR) ?? [],
    ).map((part) => [getMotionId(part), part]),
  );
  const starts = new Map<string, DOMRect>(
    Array.from(leavingParts, ([id, part]) => [
      id,
      part.getBoundingClientRect(),
    ]),
  );
  const enteringParts = Array.from(
    entering.querySelectorAll<HTMLElement>(KEPT_PART_SELECTOR),
  );
  const travellers = enteringParts.filter((part) =>
    starts.has(getMotionId(part)),
  );
  const travellerIds = new Set(travellers.map(getMotionId));

  if (leaving) {
    for (const target of getFadeTargets(leaving, KEPT_PART_SELECTOR)) {
      fadeOut(target);
    }
    for (const [id, part] of leavingParts) {
      if (travellerIds.has(id)) part.style.visibility = "hidden";
      else fadeOut(part);
    }
  }

  for (const target of getFadeTargets(entering, KEPT_PART_SELECTOR)) {
    fadeIn(target);
  }
  for (const part of enteringParts) {
    if (!travellerIds.has(getMotionId(part))) fadeIn(part);
  }

  if (travellers.length === 0) return;

  queueMicrotask(() => {
    for (const part of travellers) {
      const start = starts.get(getMotionId(part));
      const end = part.getBoundingClientRect();

      if (!start) continue;

      const shiftY = start.top - end.top;

      if (Math.abs(shiftY) > window.innerHeight) fadeIn(part);
      else slideFrom(part, start.left - end.left, shiftY);
    }
  });
};
