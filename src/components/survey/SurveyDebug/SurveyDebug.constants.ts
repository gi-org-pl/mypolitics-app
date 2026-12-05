import { lazy } from "react";

// The panel is its own chunk: a session without the debug mode never loads
// it, nor the utils only it uses.
export const LazySurveyDebugPanel = lazy(() =>
  import("./SurveyDebugPanel/SurveyDebugPanel").then(
    ({ SurveyDebugPanel }) => ({ default: SurveyDebugPanel }),
  ),
);
