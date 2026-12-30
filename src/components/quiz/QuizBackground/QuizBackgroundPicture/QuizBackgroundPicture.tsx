import { createElement, useMemo } from "react";

import { QUIZ_BACKGROUND_SOFT_EDGE_PX } from "@/constants/quiz-background";
import { getQuizBackground } from "@/utils/quiz-background/getQuizBackground";

import type { QuizBackgroundPictureProps } from "./QuizBackgroundPicture.types";

// One picture of a quiz's background, on the base colour over its whole
// place: it covers the picture under it, so the one that takes the place of
// another only has to fade in.
//
// A measured picture stands at its own size from the top of the place,
// centred, and the place cuts off what it does not show. A place wider than
// the picture (a window being widened, until the redraw) scales it up to
// cover the width from the top. A place taller than the picture shows the
// base under it for that moment, so a height transition never scales it; the
// picture then runs out into the base instead of ending in a straight edge.
export const QuizBackgroundPicture = ({
  ref,
  slug,
  colors,
  mode,
  intensity,
  frame,
  placement,
}: QuizBackgroundPictureProps) => {
  const { base, width, height, shapes } = useMemo(
    () => getQuizBackground({ slug, colors, mode, intensity, ...frame }),
    [slug, colors, mode, intensity, frame],
  );
  const isMeasured = placement === "measured";

  return (
    <div
      ref={ref}
      className="absolute inset-0"
      style={{ backgroundColor: base }}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        focusable="false"
        {...(isMeasured
          ? {
              width,
              height,
              preserveAspectRatio: "xMidYMin slice",
              className:
                "absolute top-0 left-1/2 block min-w-full -translate-x-1/2 opacity-100 transition-opacity duration-300 motion-reduce:transition-none",
            }
          : {
              preserveAspectRatio: "xMidYMid slice",
              className: `block size-full ${placement === "hidden" ? "opacity-0" : ""}`,
            })}
      >
        {shapes.map((shape, index) =>
          createElement(shape.element, {
            // The shapes are drawn in a fixed order and never move between
            // places, so their place is their identity.
            key: `${shape.element}-${index}`,
            ...shape.attributes,
          }),
        )}
      </svg>
      {isMeasured && (
        // As tall as the place is taller than the picture, up to the size of
        // the soft edge: nothing while the picture fills the place.
        <div
          className="absolute inset-x-0"
          style={{
            bottom: `calc(100% - ${height}px)`,
            height: `calc(100% - ${height}px)`,
            maxHeight: QUIZ_BACKGROUND_SOFT_EDGE_PX,
            backgroundImage: `linear-gradient(transparent, ${base})`,
          }}
        />
      )}
    </div>
  );
};
