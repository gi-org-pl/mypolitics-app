import type { QuizOrientation } from "@/types/orientation";
import type { OwnResultModule } from "@/types/results";

import { TEMPORARY_PREZYDENCKI2025_RESULT_MODULE_ORIENTATIONS } from "./result-module-orientations-prezydencki2025";
import { TEMPORARY_MYPOLITICS_RESULT_MODULES } from "./result-modules-mypolitics";
import { TEMPORARY_PREZYDENCKI2025_RESULT_MODULES } from "./result-modules-prezydencki2025";

// TEMPORARY: the result modules of the two quizzes whose surveys in the API
// have none (README.md beside this file). This is the only module of the
// folder that code outside it imports, and only the API service does (a test
// keeps it so).

// The published surveys with a list, by their identifier, each with the key of
// its list below. These are the versions published without result sections;
// no other survey has a list, not even a newer version of the same quiz.
const TEMPORARY_RESULT_MODULE_KEYS: Record<string, string> = {
  "60beb898-a4e4-4160-88c4-07a9931ab499": "qt-2025",
  "35127907-91bb-473c-9ff7-bb1c3ccd1a0b": "prezydencki2025",
  "d1c3c00b-98eb-4072-8944-07349d2a6b94": "prezydencki2025",
  "270f6c12-6551-4661-bfcf-52635a703928": "prezydencki2025",
};

// The key of the list of a survey, whose identifier may be in any letter
// case; nothing for a survey without a list.
export const getTemporaryResultModuleKey = (
  surveyId: string,
): string | undefined => {
  const id = surveyId.toLowerCase();

  return Object.hasOwn(TEMPORARY_RESULT_MODULE_KEYS, id)
    ? TEMPORARY_RESULT_MODULE_KEYS[id]
    : undefined;
};

// The result modules the app keeps for a quiz, one file per quiz. An
// identifier a version does not have is dropped when the list is read, unless
// the types and names of the orientations are kept below. A list from the API
// wins over the one here.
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

// The type and the name of each orientation a list points at, by the key of
// the list and the identifier in it. Kept for a quiz whose earlier
// versions have the same orientations under other identifiers: the list is
// put onto such a version by them, so that its results have their modules.
export const TEMPORARY_RESULT_MODULE_ORIENTATIONS: Record<
  string,
  Record<string, Pick<QuizOrientation, "type" | "name">>
> = {
  prezydencki2025: TEMPORARY_PREZYDENCKI2025_RESULT_MODULE_ORIENTATIONS,
};
