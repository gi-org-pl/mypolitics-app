import { createContext } from "react";

import type { SurveySessionStore } from "@/types/survey";

// A run of the questionnaire that stays in the browser tab: the editor's
// "Wypróbuj". When a store is given here, the session lives in that store
// alone - never in the storage of the tab - and the run sends nothing, reads
// nothing from the API and remembers nothing: the answers are not handed in,
// the result link is not asked for, the answer counts of the checkpoints are
// not read and the result is not remembered as the taker's own. Absent, the
// questionnaire runs as it does for a taker.
export const LocalSessionContext = createContext<
  SurveySessionStore | undefined
>(undefined);
