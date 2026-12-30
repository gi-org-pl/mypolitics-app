import { lazy } from "react";

import type { BuildWay } from "./EditorLandingWays.types";

export const BUILD_WAYS: readonly BuildWay[] = ["ai", "blank"];

// The quiz is a chunk of its own, with the editor's and the result's pieces
// it is made of: loaded once the section comes near the screen.
export const LazyBuildStage = lazy(() =>
  import("./BuildStage/BuildStage").then(({ BuildStage }) => ({
    default: BuildStage,
  })),
);

// The pieces of the quiz in the order they are added.
export const BUILD_PIECES = [
  "title",
  "orientations",
  "question",
  "result",
] as const;

// How long after one piece the next one of an assistant's reply appears.
export const BUILD_STEP_MS = 420;

// Nothing in the quiz moves under reduced motion or after the stop-motion
// button, the editor's and the result's pieces included.
export const STILL_CLASS_NAME = "**:transition-none!";
