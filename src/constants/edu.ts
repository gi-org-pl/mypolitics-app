import { msg } from "@lingui/core/macro";

import type {
  EduDownload,
  EduQuizGroup,
  EduQuizOwn,
  EduScenario,
  EduSurveyState,
} from "@/types/edu";

// The quizzes of the educational section, in the order of the page. Each
// is a quiz the app has a page for (`QUIZ_PROJECT_IDS`), and none of them is
// in the main catalogue: / and /quizzes never list them. A quiz is added here
// once it is published; until then a group is empty and not shown.
export const EDU_QUIZZES: Record<EduQuizGroup, EduQuizOwn[]> = {
  programme: [],
  partners: [],
};

// Where the files of the section are kept (the asset bucket's prefix of the
// section).
export const EDU_FILES_URL = "https://assets.mypolitics.pl/mypolitics/edu";

// The files of the guide page, in its order. A file gets its address and
// size once it is uploaded.
export const EDU_DOWNLOADS: EduDownload[] = [
  {
    id: "guide",
    name: msg`Poradnik dla nauczyciela WOS i organizacji`,
    format: "PDF",
  },
  {
    id: "short",
    name: msg`Materiały skrócone dla edukatorów`,
    format: "PDF",
  },
  {
    id: "infographics",
    name: msg`Infografiki do wyświetlenia na lekcji`,
    format: "ZIP",
  },
  { id: "worksheet", name: msg`Karta pracy dla ucznia`, format: "PDF" },
  { id: "poster", name: msg`Plakat edukacyjny`, format: "PDF" },
  {
    id: "methodology",
    name: msg`Dokumentacja metodologiczna`,
    format: "PDF",
  },
  {
    id: "scenario-neighbours",
    name: msg`Scenariusz: Polska i jej sąsiedzi`,
    format: "PDF",
  },
  {
    id: "worksheet-neighbours",
    name: msg`Karta pracy: Polska i jej sąsiedzi`,
    format: "PDF",
  },
  {
    id: "scenario-eu",
    name: msg`Scenariusz: Unia Europejska w praktyce`,
    format: "PDF",
  },
  {
    id: "worksheet-eu",
    name: msg`Karta pracy: Unia Europejska w praktyce`,
    format: "PDF",
  },
  {
    id: "scenario-municipality",
    name: msg`Scenariusz: Młodzi obywatele w gminie`,
    format: "PDF",
  },
  {
    id: "worksheet-municipality",
    name: msg`Karta pracy: Młodzi obywatele w gminie`,
    format: "PDF",
  },
  {
    id: "scenario-consultation",
    name: msg`Scenariusz: Quiz „Samorząd” przed konsultacjami`,
    format: "PDF",
  },
  {
    id: "worksheet-consultation",
    name: msg`Karta pracy: Quiz „Samorząd” przed konsultacjami`,
    format: "PDF",
  },
];

// The file of the guide itself, which the band and the teaser offer.
export const EDU_GUIDE_FILE_ID = "guide";

// The lesson scenarios of the guide, from its content draft.
export const EDU_SCENARIOS: EduScenario[] = [
  {
    id: "neighbours",
    title: msg`Polska i jej sąsiedzi`,
    topic: msg`Sprawy międzynarodowe`,
    audience: msg`Klasa VIII szkoły podstawowej`,
    minutes: 45,
    scenarioFileId: "scenario-neighbours",
    worksheetFileId: "worksheet-neighbours",
  },
  {
    id: "eu",
    title: msg`Unia Europejska w praktyce`,
    topic: msg`Polska w Europie`,
    audience: msg`Liceum i technikum`,
    minutes: 45,
    scenarioFileId: "scenario-eu",
    worksheetFileId: "worksheet-eu",
  },
  {
    id: "municipality",
    title: msg`Młodzi obywatele w gminie`,
    topic: msg`Społeczność lokalna i samorząd terytorialny`,
    audience: msg`Klasa VII szkoły podstawowej`,
    minutes: 45,
    scenarioFileId: "scenario-municipality",
    worksheetFileId: "worksheet-municipality",
  },
  {
    id: "consultation",
    title: msg`Quiz „Samorząd” przed konsultacjami`,
    topic: msg`Dla liderów młodzieżowych`,
    audience: msg`Samorząd uczniowski, rada młodzieżowa`,
    minutes: 45,
    scenarioFileId: "scenario-consultation",
    worksheetFileId: "worksheet-consultation",
  },
];

// The survey has no questionnaire yet: its page informs and offers no
// start. It becomes `{ state: "live", startPath }` once the questionnaire is
// published.
export const EDU_SURVEY: EduSurveyState = { state: "info" };
