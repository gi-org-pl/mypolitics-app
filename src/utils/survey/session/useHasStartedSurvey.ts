import { useSyncExternalStore } from "react";

import { getSafeSessionStorage } from "@/utils/storage/getSafeSessionStorage";

import { hasStartedSurvey } from "./hasStartedSurvey";

const subscribe = () => () => undefined;

// Whether the taker is partway through the quiz of this slug. The progress is
// in the storage of the tab, which the prerender cannot see, so the answer is
// "no" on the server and while the browser hydrates the prerendered HTML, and
// the real one follows in the next render: the start of a quiz first looks as
// the prerender drew it, and the continue state comes after.
export const useHasStartedSurvey = (slug: string | undefined): boolean =>
  useSyncExternalStore(
    subscribe,
    () => hasStartedSurvey(slug, getSafeSessionStorage()),
    () => false,
  );
