import type { QuizOrientation } from "@/types/orientation";
import type { MockedQuizSource } from "@/types/quiz-mock";
import type { MockQuizListItem } from "@/types/quiz-mock-list";
import type { OwnResultModule } from "@/types/results";
import { TEMPORARY_PREZYDENCKI2025_RESULT_MODULE_ORIENTATIONS } from "./result-module-orientations-prezydencki2025";
import { TEMPORARY_600_PYTAN_RESULT_MODULES } from "./result-modules-600-pytan";
import { TEMPORARY_2137VALUES_RESULT_MODULES } from "./result-modules-2137values";
import { TEMPORARY_EUROWYBORCZY_2024_RESULT_MODULES } from "./result-modules-eurowyborczy-2024";
import { TEMPORARY_FILOZOFICZNY_RESULT_MODULES } from "./result-modules-filozoficzny";
import { TEMPORARY_KRAJE_STAROZYTNE_RESULT_MODULES } from "./result-modules-kraje-starozytne";
import { TEMPORARY_MYPOLITICS_RESULT_MODULES } from "./result-modules-mypolitics";
import { TEMPORARY_ORIENTACJA_SEKSUALNA_RESULT_MODULES } from "./result-modules-orientacja-seksualna";
import { TEMPORARY_POLITYKA_USA_RESULT_MODULES } from "./result-modules-polityka-usa";
import { TEMPORARY_POLSKIE_LATA_90_RESULT_MODULES } from "./result-modules-polskie-lata-90";
import { TEMPORARY_PREFERENCJE_MUZYCZNE_RESULT_MODULES } from "./result-modules-preferencje-muzyczne";
import { TEMPORARY_PREZYDENCKI2025_RESULT_MODULES } from "./result-modules-prezydencki2025";
import { TEMPORARY_TEST_MESKOSCI_RESULT_MODULES } from "./result-modules-test-meskosci";
import { TEMPORARY_WARSZAWSKI_RADAR_WYBORCZY_RESULT_MODULES } from "./result-modules-warszawski-radar-wyborczy";
import { TEMPORARY_WYBORCZY_2023_RESULT_MODULES } from "./result-modules-wyborczy-2023";

// TEMPORARY: the quiz data the app holds until the quizzes are uploaded to
// the API (README.md beside this file). This is the only module of the folder
// that code outside it imports, and only the API service does (a test keeps
// it so). #479 deletes the folder.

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
    "wyborczy-2023": TEMPORARY_WYBORCZY_2023_RESULT_MODULES,
    "warszawski-radar-wyborczy":
      TEMPORARY_WARSZAWSKI_RADAR_WYBORCZY_RESULT_MODULES,
    "eurowyborczy-2024": TEMPORARY_EUROWYBORCZY_2024_RESULT_MODULES,
    "polityka-usa": TEMPORARY_POLITYKA_USA_RESULT_MODULES,
    "2137values": TEMPORARY_2137VALUES_RESULT_MODULES,
    "600-pytan": TEMPORARY_600_PYTAN_RESULT_MODULES,
    "polskie-lata-90": TEMPORARY_POLSKIE_LATA_90_RESULT_MODULES,
    "kraje-starozytne": TEMPORARY_KRAJE_STAROZYTNE_RESULT_MODULES,
    "preferencje-muzyczne": TEMPORARY_PREFERENCJE_MUZYCZNE_RESULT_MODULES,
    "test-meskosci": TEMPORARY_TEST_MESKOSCI_RESULT_MODULES,
    filozoficzny: TEMPORARY_FILOZOFICZNY_RESULT_MODULES,
    "orientacja-seksualna": TEMPORARY_ORIENTACJA_SEKSUALNA_RESULT_MODULES,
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

// The quizzes the mock of whole quizzes serves (`TEMPORARY_MOCKED_QUIZZES`),
// loaded on demand: only the API client calls this, in a build with
// `VITE_QUIZ_MOCKS=true`, so no other build holds any of them.
export const loadTemporaryMockedQuizzes = async (): Promise<
  Record<string, MockedQuizSource>
> => (await import("./mocked-quizzes")).TEMPORARY_MOCKED_QUIZZES;

// The same quizzes, and the two the API has without their tags, as items of
// the API's list of quizzes; loaded on demand in the same builds alone.
export const loadTemporaryQuizList = async (): Promise<MockQuizListItem[]> =>
  (await import("./quiz-list.json")).default;
