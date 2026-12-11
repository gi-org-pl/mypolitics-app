import { useSyncExternalStore } from "react";

import { SURVEY_SESSION_STORAGE_KEY } from "@/constants/survey";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";
import { getSafeSessionStorage } from "@/utils/storage/getSafeSessionStorage";

import { hasStartedSurvey } from "./hasStartedSurvey";
import { surveyProgressListeners } from "./surveyProgressListeners";

// A change made on this page tells the listeners at once; one made in
// another tab comes as a storage event - of a record of a quiz, or of the
// whole storage being cleared.
const subscribe = (onChange: () => void) => {
  const onStorage = ({ key }: StorageEvent) => {
    if (key === null || key.startsWith(SURVEY_SESSION_STORAGE_KEY)) onChange();
  };

  surveyProgressListeners.add(onChange);
  window.addEventListener("storage", onStorage);

  return () => {
    surveyProgressListeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
};

// Whether the taker is partway through the quiz of this slug, in this tab or
// any other, kept up to date. The progress is in the storage of the browser,
// which the prerender cannot see, so the answer is "no" on the server and
// while the browser hydrates the prerendered HTML, and the real one follows in
// the next render: the start of a quiz first looks as the prerender drew it,
// and the continue state comes after.
export const useHasStartedSurvey = (slug: string | undefined): boolean =>
  useSyncExternalStore(
    subscribe,
    () =>
      hasStartedSurvey(slug, {
        local: getSafeLocalStorage(),
        tab: getSafeSessionStorage(),
      }),
    () => false,
  );
