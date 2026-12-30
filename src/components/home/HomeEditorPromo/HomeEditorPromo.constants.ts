import { msg } from "@lingui/core/macro";
import { lazy } from "react";

import type { HomeEditorExampleId } from "@/types/home-editor-example";

// The examples are a chunk of their own, with the parts of the results they
// are made of: the home page loads them only once their place comes near the
// screen.
export const LazyHomeEditorExamples = lazy(() =>
  import("./HomeEditorExamples/HomeEditorExamples").then(
    ({ HomeEditorExamples }) => ({ default: HomeEditorExamples }),
  ),
);

// The groups in the order they are shown, by the name of their tab.
export const HOME_EDITOR_GROUPS = [
  { id: "commune", label: msg`Gmina` },
  { id: "class", label: msg`Klasa` },
  { id: "team", label: msg`Zespół` },
  { id: "friends", label: msg`Znajomi` },
] as const satisfies readonly { id: HomeEditorExampleId; label: object }[];

export const HOME_EDITOR_GROUP_IDS = HOME_EDITOR_GROUPS.map(({ id }) => id);

// How long an example stays once its story has been told, before the next one
// takes its place: enough to look around the result and read the line under
// the group.
export const EXAMPLE_REST_MS = 4000;

// The white card the examples are drawn on. It is as tall as an example from
// the start, so nothing moves when they load. On a phone that is the band
// with the title, a square as wide as the card up to 20 rem, and the row of
// the group under it; from the tablet up the band and a square of 19 rem.
export const EXAMPLES_CARD_CLASS_NAME =
  "w-full min-w-0 overflow-hidden rounded-3xl bg-white shadow-lg min-h-[calc(min(100vw-6rem,20rem)+12.5rem)] md:min-h-116";
