import { lazy } from "react";

// The panel is its own chunk: a session without the debug mode never loads
// it, nor the utils only it uses.
export const LazySurveyDebugPanel = lazy(() =>
  import("./SurveyDebugPanel/SurveyDebugPanel").then(
    ({ SurveyDebugPanel }) => ({ default: SurveyDebugPanel }),
  ),
);

// The place of the panel on the quiz page. On a narrow screen it follows the
// questionnaire, so it never covers a question. On a wide one it stands to
// the right of the quiz column - positioned against the page's column - and
// is exactly as tall as that column, so it never reaches the footer.
export const PANEL_PLACE_CLASS_NAME =
  "mt-4 w-full xl:absolute xl:inset-y-0 xl:left-full xl:mt-0 xl:ml-4 xl:w-84";
