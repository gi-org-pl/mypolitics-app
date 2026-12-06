import { lazy } from "react";

// The illustration is a chunk of its own, with the editor's pieces it is made
// of: the home page loads it only once its place comes near the screen.
export const LazyHomeEditorIllustration = lazy(() =>
  import("./HomeEditorIllustration/HomeEditorIllustration").then(
    ({ HomeEditorIllustration }) => ({ default: HomeEditorIllustration }),
  ),
);

// The white card the illustration is drawn on. It is as tall as the
// illustration from the start - the pool above the answers on a phone, beside
// them from the small tablet up - so nothing moves when the illustration
// arrives. Below 360 px the plus of the first answer goes under the dropped
// pill, so the card keeps room for that line in every frame and the page
// under it never moves with the loop.
export const ILLUSTRATION_CARD_CLASS_NAME =
  "w-full min-w-0 rounded-3xl bg-white p-4 shadow-lg min-h-86 min-[360px]:min-h-74 sm:min-h-44 md:min-h-48 md:p-6";
