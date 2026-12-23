import { Suspense } from "react";

import { ErrorBoundary } from "@/components/shared/ErrorBoundary/ErrorBoundary";
import { useDebugMode } from "@/utils/debug/useDebugMode";

import {
  LazySurveyDebugPanel,
  PANEL_PLACE_CLASS_NAME,
} from "./SurveyDebug.constants";
import type { SurveyDebugProps } from "./SurveyDebug.types";

// The debug panel of a quiz, while the debug mode is on. While it is off
// nothing is rendered, and nothing of the panel is loaded. The page's column
// is the reference of its place on a wide screen, so the page sets it
// `relative`.
export const SurveyDebug = ({ survey }: SurveyDebugProps) => {
  const { isActive } = useDebugMode();

  if (!isActive) return null;

  return (
    <div data-testid="debug-panel-place" className={PANEL_PLACE_CLASS_NAME}>
      <ErrorBoundary>
        <Suspense fallback={null}>
          <LazySurveyDebugPanel survey={survey} />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
};
