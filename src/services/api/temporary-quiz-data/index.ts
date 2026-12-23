import type { QuizOrientation } from "@/types/orientation";
import type { OwnResultModule } from "@/types/results";

import { TEMPORARY_PREZYDENCKI2025_RESULT_MODULE_ORIENTATIONS } from "./result-module-orientations-prezydencki2025";
import { TEMPORARY_MYPOLITICS_RESULT_MODULES } from "./result-modules-mypolitics";
import { TEMPORARY_PREZYDENCKI2025_RESULT_MODULES } from "./result-modules-prezydencki2025";

// TEMPORARY: the result modules of the two quizzes whose surveys in the API
// have none (README.md beside this file). This is the only module of the
// folder that code outside it imports, and only the API service does (a test
// keeps it so).

// The result modules the app keeps for a quiz, by the slug of the quiz
// (`QUIZ_PROJECT_IDS`), one file per quiz. A survey finds its list through
// its project, so every version of a quiz - and an older version a result
// names - is read with it; an identifier a version does not have is dropped
// when the list is read, unless the types and names of the orientations are
// kept below. A list from the API wins over the one here.
//
// A record is written as the body the API takes to create it
// (`POST /v1/survey/{id}/result-sections`), with its identifier: its settings
// in `config` and its texts in `copies`, each a list of pairs of a key and a
// value, a text holding each language. A list can therefore be saved in the
// API as it is.
export const TEMPORARY_RESULT_MODULE_LISTS: Record<string, OwnResultModule[]> =
  {
    "qt-2025": TEMPORARY_MYPOLITICS_RESULT_MODULES,
    prezydencki2025: TEMPORARY_PREZYDENCKI2025_RESULT_MODULES,
  };

// The type and the name of each orientation a list points at, by the slug of
// the quiz and the identifier in the list. Kept for a quiz whose earlier
// versions have the same orientations under other identifiers: the list is
// put onto such a version by them, so that its results have their modules.
export const TEMPORARY_RESULT_MODULE_ORIENTATIONS: Record<
  string,
  Record<string, Pick<QuizOrientation, "type" | "name">>
> = {
  prezydencki2025: TEMPORARY_PREZYDENCKI2025_RESULT_MODULE_ORIENTATIONS,
};
