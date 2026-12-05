import type { OwnResultModule } from "@/types/results";
import type { TranslatedText } from "@/types/text";

import { EUROWYBORCZY_2024_RESULT_MODULES } from "./result-modules-eurowyborczy-2024";
import { MYPOLITICS_RESULT_MODULES } from "./result-modules-mypolitics";
import { POLITYKA_USA_RESULT_MODULES } from "./result-modules-polityka-usa";
import { PREZYDENCKI2025_RESULT_MODULES } from "./result-modules-prezydencki2025";
import { WARSZAWSKI_RADAR_WYBORCZY_RESULT_MODULES } from "./result-modules-warszawski-radar-wyborczy";
import { WYBORCZY_2023_RESULT_MODULES } from "./result-modules-wyborczy-2023";

// The result modules the app keeps for a quiz, by the slug of the quiz
// (`QUIZ_PROJECT_IDS`), one file per quiz. A survey finds its list through
// its project, so every version of a quiz - and an older version a result
// names - is read with it; an identifier a version does not have is dropped
// when the list is read. A list from the API wins over the one here.
//
// A record is written as the body the API takes to create it
// (`POST /v1/survey/{id}/result-sections`), with its identifier: its settings
// in `config` and its texts in `copies`, each a list of pairs of a key and a
// value, a text holding each language. A list can therefore be saved in the
// API as it is.
export const OWN_RESULT_MODULES: Record<string, OwnResultModule[]> = {
  mypolitics: MYPOLITICS_RESULT_MODULES,
  prezydencki2025: PREZYDENCKI2025_RESULT_MODULES,
  "wyborczy-2023": WYBORCZY_2023_RESULT_MODULES,
  "warszawski-radar-wyborczy": WARSZAWSKI_RADAR_WYBORCZY_RESULT_MODULES,
  "eurowyborczy-2024": EUROWYBORCZY_2024_RESULT_MODULES,
  "polityka-usa": POLITYKA_USA_RESULT_MODULES,
};

// The name of the comparison with the orientations of a quiz's header, on its
// tab, by the slug of the quiz: what the quiz compares with, as the old site
// named it. A parameter of the app alone - the API does not hold it - so it is
// not part of any list: it is added to the header of the quiz when the quiz is
// read, wherever the header comes from.
export const QUIZ_COMPARE_LABELS: Record<string, TranslatedText> = {
  mypolitics: { pl: "Z tożsamością", en: "With an identity" },
  prezydencki2025: { pl: "Z kandydatem", en: "With a candidate" },
  "wyborczy-2023": { pl: "Z komitetem", en: "With a committee" },
  "warszawski-radar-wyborczy": { pl: "Z kandydatem", en: "With a candidate" },
  "eurowyborczy-2024": { pl: "Z komitetem", en: "With a committee" },
  "polityka-usa": { pl: "Z partią", en: "With a party" },
};
