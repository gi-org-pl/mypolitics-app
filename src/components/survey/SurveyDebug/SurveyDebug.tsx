import { Suspense } from "react";

import { useDebugMode } from "@/utils/debug/useDebugMode";

import { LazySurveyDebugPanel } from "./SurveyDebug.constants";
import type { SurveyDebugProps } from "./SurveyDebug.types";

// The debug panel of a quiz, while the debug mode is on. While it is off
// nothing is rendered, and nothing of the panel is loaded.
export const SurveyDebug = ({ survey }: SurveyDebugProps) => {
  const { isActive } = useDebugMode();

  if (!isActive) return null;

  return (
    <Suspense fallback={null}>
      <LazySurveyDebugPanel survey={survey} />
    </Suspense>
  );
};
