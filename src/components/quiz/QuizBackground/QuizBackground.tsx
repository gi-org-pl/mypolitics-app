import { createElement, useMemo } from "react";

import { getQuizBackground } from "@/utils/quiz-background/getQuizBackground";

import type { QuizBackgroundProps } from "./QuizBackground.types";
import { useQuizBackgroundFrame } from "./utils/useQuizBackgroundFrame";

// The generated background of a band of a quiz's landing page. It lies
// behind the band's content and fills the band, whatever its size: the
// picture is drawn for the measured size and kept calm around the band's
// text. Once measured, the picture stands at its own size from the band's
// top, centred, and the band cuts off what it does not show, so a band that
// changes height shows more or less of the same picture and nothing in it
// moves or scales (#859). Decoration only - hidden from assistive technology
// and from the pointer.
export const QuizBackground = ({
  slug,
  colors,
  mode,
  textRef,
  intensity,
}: QuizBackgroundProps) => {
  const { frameRef, frame, isMeasured } = useQuizBackgroundFrame(textRef);
  const background = useMemo(
    () => getQuizBackground({ slug, colors, mode, intensity, ...frame }),
    [slug, colors, mode, intensity, frame],
  );

  return (
    <div
      ref={frameRef}
      aria-hidden="true"
      data-style={background.style}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ backgroundColor: background.base }}
    >
      <svg
        viewBox={`0 0 ${background.width} ${background.height}`}
        focusable="false"
        {...(isMeasured
          ? {
              width: background.width,
              height: background.height,
              // A band wider than its picture (a window being widened,
              // until the redraw) scales it up to cover its width from the
              // top; a band taller than its picture shows the base under it
              // for that moment instead, so a height transition never
              // scales the picture.
              preserveAspectRatio: "xMidYMin slice",
              className:
                "absolute top-0 left-1/2 block min-w-full -translate-x-1/2",
            }
          : {
              preserveAspectRatio: "xMidYMid slice",
              className: "block size-full",
            })}
      >
        {background.shapes.map((shape, index) =>
          createElement(shape.element, {
            // The shapes are drawn in a fixed order and never move between
            // places, so their place is their identity.
            key: `${shape.element}-${index}`,
            ...shape.attributes,
          }),
        )}
      </svg>
    </div>
  );
};
