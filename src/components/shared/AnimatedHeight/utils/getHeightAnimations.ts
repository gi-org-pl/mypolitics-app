import { HEIGHT_PROPERTIES } from "../AnimatedHeight.constants";

// What is moving a height of its own inside an element right now: the CSS
// transitions, CSS animations and Web Animations animations of a property
// that sets a height - an explanation that opens, another animated box
// further down. The browser is asked for the animations it is running;
// nothing is measured. Where it cannot be asked, the answer is none.
export const getHeightAnimations = (element: Element): Animation[] =>
  typeof element.getAnimations === "function"
    ? element
        .getAnimations({ subtree: true })
        .filter(
          ({ playState, effect }) =>
            playState === "running" &&
            effect !== null &&
            "getKeyframes" in effect &&
            (effect as KeyframeEffect)
              .getKeyframes()
              .some((keyframe) =>
                HEIGHT_PROPERTIES.some((property) => property in keyframe),
              ),
        )
    : [];
