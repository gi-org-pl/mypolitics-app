import { useEffect, useRef, useState } from "react";

import { HOME_HERO_SAMPLE_SLIDE_MS } from "@/constants/home";
import type { QuizCatalogueOrientation } from "@/types/quiz-catalogue";
import { preloadImage } from "@/utils/dom/preloadImage";
import { useIsMotionReduced } from "@/utils/motion/useIsMotionReduced";
import { getRandomInteger } from "@/utils/number/getRandomInteger";

import {
  SAMPLE_CONFIDENCE,
  SAMPLE_CONFIDENCE_MAX,
  SAMPLE_CONFIDENCE_MIN,
} from "../HomeHero.constants";
import type { HomeHeroSampleEntry } from "../HomeHeroSample/HomeHeroSample.types";
import { continueSampleDeck } from "./continueSampleDeck";
import { drawSampleDeck } from "./drawSampleDeck";

// The examples the hero's card draws. First `first` with the confidence of
// the design - in the prerender too, so the page the app takes over is the
// one it would draw itself. When the identities come later, from the API, it
// comes with them. Each time `step` moves on, the next identity of
// the quiz comes in with a random confidence while the one before goes out;
// the identities come in rounds, each in a new random order, and none
// follows itself. The one going out is dropped once it has slid away. When
// `orientations` narrows (a name no longer fits the card at a new width),
// the rest of the round keeps only those still given. The image of the next
// identity is fetched ahead, while something moves at all (not under reduced
// motion, nor after the stop-motion button).
export const useSampleCycle = (
  orientations: readonly QuizCatalogueOrientation[],
  first: QuizCatalogueOrientation | undefined,
  step: number,
  random: () => number = Math.random,
): HomeHeroSampleEntry[] => {
  const isMotionReduced = useIsMotionReduced();
  const [examples, setExamples] = useState<HomeHeroSampleEntry[]>([]);
  const deck = useRef<QuizCatalogueOrientation[]>([]);
  const shownOrientation = useRef(first);
  const shownStep = useRef(step);
  const isLeaving = examples.length > 1;

  if (first && examples.length === 0) {
    setExamples([
      {
        id: 0,
        orientation: first,
        confidence: SAMPLE_CONFIDENCE,
        motion: "none",
      },
    ]);
  }

  useEffect(() => {
    if (isMotionReduced || !first) return;

    shownOrientation.current ??= first;
    deck.current = continueSampleDeck(
      deck.current,
      orientations,
      shownOrientation.current,
      random,
    );
    preloadImage(deck.current[0]?.imageUrl);
  }, [isMotionReduced, first, orientations, random]);

  useEffect(() => {
    const current = examples.at(-1);

    if (step === shownStep.current || !current) return;

    shownStep.current = step;
    deck.current = continueSampleDeck(
      deck.current,
      orientations,
      current.orientation,
      random,
    );

    const next = deck.current.shift() ?? current.orientation;

    shownOrientation.current = next;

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
