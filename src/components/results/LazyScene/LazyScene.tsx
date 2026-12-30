import { type ReactNode, Suspense } from "react";

import { ErrorBoundary } from "@/components/shared/ErrorBoundary/ErrorBoundary";
import { FADE_IN_CLASS_NAME } from "@/constants/motion";

interface LazySceneProps {
  onFail: () => void; // the scene could not be loaded or drawn
  children: ReactNode; // the scene, a component loaded on demand
}

// A scene in its dialog: an empty stage while its script loads, then the
// scene. A scene that fails is reported, and the dialog falls back to an
// explanation in words.
export const LazyScene = ({ onFail, children }: LazySceneProps) => (
  <ErrorBoundary onError={onFail}>
    <Suspense
      fallback={
        <div
          data-testid="module-scene-loading"
          className="-mx-[23px] h-96 bg-gi-light-gray md:mx-0 md:rounded-2xl"
        />
      }
    >
      <div
        className={`max-md:flex max-md:grow max-md:flex-col ${FADE_IN_CLASS_NAME}`}
      >
        {children}
      </div>
    </Suspense>
  </ErrorBoundary>
);
