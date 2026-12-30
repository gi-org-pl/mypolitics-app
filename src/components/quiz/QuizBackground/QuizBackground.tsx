import { useMemo } from "react";

import { getQuizBackgroundBase } from "@/utils/quiz-background/getQuizBackgroundBase";
import { getQuizBackgroundStyle } from "@/utils/quiz-background/getQuizBackgroundStyle";
import { getQuizColors } from "@/utils/quiz-background/getQuizColors";

import type { QuizBackgroundProps } from "./QuizBackground.types";
import { QuizBackgroundPicture } from "./QuizBackgroundPicture/QuizBackgroundPicture";
import { useQuizBackgroundFrame } from "./utils/useQuizBackgroundFrame";
import { useQuizBackgroundPictures } from "./utils/useQuizBackgroundPictures";

// The generated background of a band of a quiz's landing page. It lies
// behind the band's content and fills the band, whatever its size: the
// picture is drawn for the measured size and kept calm around the band's
// text. A band that changes height shows more or less of the same picture and
// nothing in it moves or scales (#859). A band that needs another picture
// fades from one to the other: the shapes depend on the size, so the two have
// nothing in common that could move (#1254). Decoration only - hidden from
// assistive technology and from the pointer. The first picture comes in once
// the band is measured: the default frame of the prerender is another picture,
// so showing it first would swap it for the real one a moment later.
//
// A place of a known size - the short card, which is saved as an image - gives
// the frame itself: nothing is measured, the picture is there from the first
// render, and it covers the place from its middle.
export const QuizBackground = ({
  slug,
  colors,
  mode,
  textRef,
  intensity,
  frame: fixedFrame,
}: QuizBackgroundProps) => {
  const base = useMemo(
    () => getQuizBackgroundBase(getQuizColors(colors), mode),
    [colors, mode],
  );
  const measured = useQuizBackgroundFrame(textRef);
  const { pictures, fadeRef } = useQuizBackgroundPictures(
    measured.frame,
    measured.isMeasured,
  );
  const picture = { slug, colors, mode, intensity };

  return (
    <div
      ref={fixedFrame ? undefined : measured.frameRef}
      aria-hidden="true"
      data-style={getQuizBackgroundStyle(slug)}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ backgroundColor: base }}
    >
      {fixedFrame ? (
        <QuizBackgroundPicture
          {...picture}
          frame={fixedFrame}
          placement="covering"
        />
      ) : (
        // A group of its own, so that the light of the two pictures is added
        // up between them and not with the base.
        <div ref={fadeRef} className="absolute inset-0 isolate">
          {pictures.map(({ key, frame, isInSight }, index) => (
            <QuizBackgroundPicture
              {...picture}
              key={key}
              frame={frame}
              placement={isInSight ? "measured" : "hidden"}
              fade={
                pictures.length > 1 ? (index === 0 ? "out" : "in") : undefined
              }
            />
          ))}
        </div>
      )}
    </div>
  );
};
