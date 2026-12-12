import { type RefObject, useEffect, useRef, useState } from "react";

import {
  QUIZ_BACKGROUND_DEFAULT_FRAME,
  QUIZ_BACKGROUND_REDRAW_DELAY_MS,
} from "@/constants/quiz-background";

import type { QuizBackgroundFrame } from "../QuizBackground.types";
import { getRedrawnFrame } from "./getRedrawnFrame";
import { getTextZone } from "./getTextZone";
import { isFrameKept } from "./isFrameKept";

// The frame the band's picture is drawn for: the size of the band and the
// zone of its text. The band is measured after layout and again whenever it
// or its text changes size (a ResizeObserver, so nothing is measured in a
// loop). The first measurement is drawn at once, for the band's exact size.
// Later ones keep the drawn frame while it still serves the band
// (`isFrameKept`), so a band whose height moves - a transition, a module
// opening, a font loading - shows more or less of one picture instead of a
// new picture on every frame. Otherwise the new frame is drawn once the band
// has kept its size for a moment. Until the first measurement - and in the
// prerender - the default frame is drawn, scaled to cover the band, so the
// first picture is the same on the server and in the browser.
export const useQuizBackgroundFrame = (
  textRef?: RefObject<HTMLElement | null>,
) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const drawnRef = useRef<QuizBackgroundFrame | undefined>(undefined);
  const [drawn, setDrawn] = useState<QuizBackgroundFrame | undefined>();

  useEffect(() => {
    const band = frameRef.current;

    if (!band || typeof ResizeObserver === "undefined") return;

    let redraw: ReturnType<typeof setTimeout> | undefined;

    const draw = (frame: QuizBackgroundFrame) => {
      drawnRef.current = frame;
      setDrawn(frame);
    };

    const measure = () => {
      const box = band.getBoundingClientRect();
      const text = textRef?.current?.getBoundingClientRect();

      if (box.width < 1 || box.height < 1) return;

      const measured = {
        width: Math.round(box.width),
        height: Math.round(box.height),
        safe: text === undefined ? undefined : getTextZone(box, text),
      };
      const current = drawnRef.current;

      clearTimeout(redraw);

      if (current === undefined) {
        draw(measured);
        return;
      }

      if (isFrameKept(current, measured)) return;

      redraw = setTimeout(
        () => draw(getRedrawnFrame(current, measured)),
        QUIZ_BACKGROUND_REDRAW_DELAY_MS,
      );
    };

    const observer = new ResizeObserver(measure);

    observer.observe(band);
    if (textRef?.current) observer.observe(textRef.current);
    measure();

    return () => {
      clearTimeout(redraw);
      observer.disconnect();
    };
  }, [textRef]);

  return {
    frameRef,
    frame: drawn ?? QUIZ_BACKGROUND_DEFAULT_FRAME,
    isMeasured: drawn !== undefined,
  };
};
