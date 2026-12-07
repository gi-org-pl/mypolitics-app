// Whether something under an element is still moving towards an end: a
// running animation or transition that finishes (one that loops for ever,
// an illustration, does not count). Where the browser cannot say, nothing
// is.
export const hasRunningMotion = (element: Element): boolean =>
  typeof element.getAnimations === "function" &&
  element
    .getAnimations({ subtree: true })
    .some(
      (animation) =>
        animation.playState === "running" &&
        animation.effect?.getComputedTiming().endTime !==
          Number.POSITIVE_INFINITY,
    );
