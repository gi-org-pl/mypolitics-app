import { createElement, useMemo } from "react";

import { getQuizBackground } from "@/utils/quiz-background/getQuizBackground";

import type { QuizBackgroundProps } from "./QuizBackground.types";
import { useQuizBackgroundFrame } from "./utils/useQuizBackgroundFrame";

// The generated background of a band of a quiz's landing page. It lies
// behind the band's content and fills the band, whatever its size: the
// picture is drawn for the measured size and kept calm around the band's
// text. Decoration only - hidden from assistive technology and from the
// pointer.
export const QuizBackground = ({
  slug,
  colors,
  mode,
  textRef,
}: QuizBackgroundProps) => {
  const { frameRef, frame } = useQuizBackgroundFrame(textRef);
  const background = useMemo(
    () => getQuizBackground({ slug, colors, mode, ...frame }),
    [slug, colors, mode, frame],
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
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
        className="block size-full"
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
