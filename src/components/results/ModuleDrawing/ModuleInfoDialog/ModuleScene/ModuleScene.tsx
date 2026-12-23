import { type ComponentType, Suspense } from "react";

import { ErrorBoundary } from "@/components/shared/ErrorBoundary/ErrorBoundary";
import { FADE_IN_CLASS_NAME } from "@/constants/motion";
import type { ResolvedModule } from "@/types/results";

interface ModuleSceneProps {
  module: ResolvedModule;
  Scene: ComponentType<{ module: ResolvedModule }>;
  onFail: () => void; // the scene could not be loaded or drawn
}

// The scene of a module in its dialog: an empty stage while its script
// loads, then the scene. A scene that fails is reported, and the dialog
// falls back to the explanation in words.
export const ModuleScene = ({ module, Scene, onFail }: ModuleSceneProps) => (
  <ErrorBoundary onError={onFail}>
    <Suspense
      fallback={
        <div
          data-testid="module-scene-loading"
          className="-mx-[23px] h-96 bg-gi-light-gray md:mx-0 md:rounded-2xl"
        />
      }
    >
      <div className={FADE_IN_CLASS_NAME}>
        <Scene module={module} />
      </div>
    </Suspense>
  </ErrorBoundary>
);
