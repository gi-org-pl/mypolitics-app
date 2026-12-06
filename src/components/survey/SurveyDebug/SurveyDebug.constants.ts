import { i18n } from "@lingui/core";
import { lazy } from "react";

import { loadDebugMessages } from "@/utils/debug/loadDebugMessages";

// The panel is its own chunk, and its texts a catalogue of their own: a
// session without the debug mode never loads them, nor the utils only the
// panel uses.
export const LazySurveyDebugPanel = lazy(async () => {
  const [{ SurveyDebugPanel }] = await Promise.all([
    import("./SurveyDebugPanel/SurveyDebugPanel"),
    loadDebugMessages(i18n),
  ]);

  return { default: SurveyDebugPanel };
});

// The place of the panel on the quiz page. On a narrow screen it follows the
// questionnaire, so it never covers a question. On a wide one it stands to
// the right of the quiz column - positioned against the page's column - and
// is exactly as tall as that column, so it never reaches the footer.
export const PANEL_PLACE_CLASS_NAME =
  "mt-4 w-full xl:absolute xl:inset-y-0 xl:left-full xl:mt-0 xl:ml-4 xl:w-84";
