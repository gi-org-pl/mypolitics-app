import { useEffect, useRef, useState } from "react";

import { HOME_HERO_SAMPLE_SLIDE_MS } from "@/constants/home";
import type { QuizCatalogueOrientation } from "@/types/quiz-catalogue";
import { preloadImage } from "@/utils/dom/preloadImage";
import { useIsMotionPaused } from "@/utils/motion/useIsMotionPaused";
import { usePrefersReducedMotion } from "@/utils/motion/usePrefersReducedMotion";
import { getRandomInteger } from "@/utils/number/getRandomInteger";

import {
  SAMPLE_CONFIDENCE,
  SAMPLE_CONFIDENCE_MAX,
  SAMPLE_CONFIDENCE_MIN,
} from "../HomeHero.constants";
import type { HomeHeroSampleEntry } from "../HomeHeroSample/HomeHeroSample.types";
import { drawSampleDeck } from "./drawSampleDeck";

// The examples the hero's card draws. First `first` with the confidence of
// the design - in the prerender too, so the page the app takes over is the
// one it would draw itself. Each time `step` moves on, the next identity of
// the quiz comes in with a random confidence while the one before goes out;
// the identities come in rounds, each in a new random order, and none
// follows itself. The one going out is dropped once it has slid away. The
// image of the next identity is fetched ahead, while something moves at all
// (not under reduced motion, nor after the stop-motion button).
export const useSampleCycle = (
  orientations: readonly QuizCatalogueOrientation[],
  first: QuizCatalogueOrientation | undefined,
  step: number,
  random: () => number = Math.random,
): HomeHeroSampleEntry[] => {
  const isReducedMotion = usePrefersReducedMotion();
  const isMotionPaused = useIsMotionPaused();
  const [examples, setExamples] = useState<HomeHeroSampleEntry[]>(() =>
    first
      ? [
          {
            id: 0,
            orientation: first,
            confidence: SAMPLE_CONFIDENCE,
            motion: "none",
          },
        ]
      : [],
  );
  const deck = useRef<QuizCatalogueOrientation[]>([]);
  const shownStep = useRef(step);
  const isLeaving = examples.length > 1;

  useEffect(() => {
    if (isReducedMotion || isMotionPaused || !first) return;

    if (deck.current.length === 0) {
      deck.current = drawSampleDeck(orientations, first, random);
    }
    preloadImage(deck.current[0]?.imageUrl);
  }, [isReducedMotion, isMotionPaused, first, orientations, random]);

  useEffect(() => {
    const current = examples.at(-1);

    if (step === shownStep.current || !current) return;

    shownStep.current = step;

    if (deck.current.length === 0) {
      deck.current = drawSampleDeck(orientations, current.orientation, random);
    }

    const next = deck.current.shift() ?? current.orientation;

    if (deck.current.length === 0) {
      deck.current = drawSampleDeck(orientations, next, random);
    }
    preloadImage(deck.current[0]?.imageUrl);

    setExamples([
      { ...current, motion: "leave" },
      {
        id: current.id + 1,
        orientation: next,
        confidence: getRandomInteger(
          SAMPLE_CONFIDENCE_MIN,
          SAMPLE_CONFIDENCE_MAX,
          random,
        ),
        motion: "enter",
      },
    ]);
  }, [step, examples, orientations, random]);

  useEffect(() => {
    if (!isLeaving) return;

    const timer = setTimeout(
      () => setExamples((shown) => shown.slice(-1)),
      HOME_HERO_SAMPLE_SLIDE_MS,
    );

    return () => clearTimeout(timer);
  }, [isLeaving]);

  return examples;
};
