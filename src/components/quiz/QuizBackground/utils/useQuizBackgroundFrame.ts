import { type RefObject, useEffect, useRef, useState } from "react";

import { QUIZ_BACKGROUND_DEFAULT_FRAME } from "@/constants/quiz-background";

import type { QuizBackgroundFrame } from "../QuizBackground.types";
import { getTextZone } from "./getTextZone";
import { isSameFrame } from "./isSameFrame";

// The size of the band the background fills and the zone of the band's text,
// measured after layout and again whenever either changes size (a
// ResizeObserver, so nothing is measured in a loop). Until then - and in the
// prerender - the default frame is drawn, scaled to cover the band, so the
// first picture is the same on the server and in the browser.
export const useQuizBackgroundFrame = (
  textRef?: RefObject<HTMLElement | null>,
) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState<QuizBackgroundFrame>(
    QUIZ_BACKGROUND_DEFAULT_FRAME,
  );

  useEffect(() => {
    const band = frameRef.current;

    if (!band || typeof ResizeObserver === "undefined") return;

    const measure = () => {
      const box = band.getBoundingClientRect();
      const text = textRef?.current?.getBoundingClientRect();

      if (box.width < 1 || box.height < 1) return;

      const next = {
        width: Math.round(box.width),
        height: Math.round(box.height),
        safe: text === undefined ? undefined : getTextZone(box, text),
      };

      // The same measurement again keeps the picture as it is.
      setFrame((previous) => (isSameFrame(previous, next) ? previous : next));
    };

    const observer = new ResizeObserver(measure);

    observer.observe(band);
    if (textRef?.current) observer.observe(textRef.current);
    measure();

    return () => observer.disconnect();
  }, [textRef]);

  return { frameRef, frame };
};
