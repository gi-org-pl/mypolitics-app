import { createElement, useMemo } from "react";

import { QUIZ_BACKGROUND_SOFT_EDGE_PX } from "@/constants/quiz-background";
import { getQuizBackground } from "@/utils/quiz-background/getQuizBackground";

import type {
  QuizBackgroundFade,
  QuizBackgroundPictureProps,
} from "./QuizBackgroundPicture.types";

const FADE_CLASS_NAMES: Record<QuizBackgroundFade, string> = {
  in: "opacity-(--quiz-background-fade) mix-blend-plus-lighter",
  out: "opacity-[calc(1-var(--quiz-background-fade))]",
};

// One picture of a quiz's background: its shapes, without the base colour
// under them, which belongs to the place and is the same for every picture.
//
// While one picture takes the place of another, the two share one fade and
// their light is added up ("plus lighter"), so a shape that is in both keeps
// its colour from start to end. The base takes no part in it: blending a
// colour with itself rounds it a level up or down from frame to frame, which
// is seen as a flicker of the whole place.
//
// A measured picture stands at its own size from the top of the place,
// centred, and the place cuts off what it does not show. A place wider than
// the picture (a window being widened, until the redraw) scales it up to
// cover the width from the top. A place taller than the picture shows the
// base under it for that moment, so a height transition never scales it; the
// picture then runs out into the base instead of ending in a straight edge.
export const QuizBackgroundPicture = ({
  slug,
  colors,
  mode,
  intensity,
  frame,
  placement,
  fade,
}: QuizBackgroundPictureProps) => {
  const { base, width, height, shapes } = useMemo(
    () => getQuizBackground({ slug, colors, mode, intensity, ...frame }),
    [slug, colors, mode, intensity, frame],
  );
  const isMeasured = placement === "measured";

  return (
    <div className={`absolute inset-0 ${fade ? FADE_CLASS_NAMES[fade] : ""}`}>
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
