import { useCallback, useEffect, useState } from "react";

import type { HomeEditorExampleId } from "@/types/home-editor-example";
import { useLoopingMotion } from "@/utils/looping-motion/useLoopingMotion";

import {
  EXAMPLE_REST_MS,
  HOME_EDITOR_GROUP_IDS,
} from "../HomeEditorPromo.constants";

// The example that is on. The examples take turns by themselves, round and
// round: a while after the story of one has ended the next one comes, as
// long as the tour is active (the section on screen, movement allowed). The
// first thing the visitor does with the examples ends the tour for good: from
// then on only the visitor chooses.
export const useExampleTour = (isActive: boolean) => {
  const [id, setId] = useState<HomeEditorExampleId>(HOME_EDITOR_GROUP_IDS[0]);
  const [endedId, setEndedId] = useState<HomeEditorExampleId | null>(null);
  const [isTouring, setIsTouring] = useState(true);
  const isResting = isTouring && isActive && endedId === id;

  useLoopingMotion(isTouring);

  useEffect(() => {
    if (!isResting) return;

    const timer = setTimeout(() => {
      const next = HOME_EDITOR_GROUP_IDS.indexOf(id) + 1;

      setEndedId(null);
      setId(HOME_EDITOR_GROUP_IDS[next % HOME_EDITOR_GROUP_IDS.length]);
    }, EXAMPLE_REST_MS);

    return () => clearTimeout(timer);
  }, [id, isResting]);

  const stop = useCallback(() => setIsTouring(false), []);
  const choose = useCallback((chosen: HomeEditorExampleId) => {
    setIsTouring(false);
    setId(chosen);
  }, []);

  return { id, choose, stop, onStoryEnd: setEndedId };
};
