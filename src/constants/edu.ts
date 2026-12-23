import { msg } from "@lingui/core/macro";

import type {
  EduCardItem,
  EduDownload,
  EduQuizGroup,
  EduQuizOwn,
  EduScenario,
  EduSurveyState,
} from "@/types/edu";

// The quizzes of the educational section, in the order of the page. Each
// is a quiz the app has a page for (`QUIZ_PROJECT_IDS` of
// `src/constants/survey.ts`), and none of them is in the main catalogue: /
// and /quizzes never list them. Until the API has them they are mocked
// quizzes (`TEMPORARY_DRAFT_QUIZZES`), taken only in a build with the mocks.
// The programme's quizzes carry their card line from the quiz template
// sheet; a partner's carries the organisation that made it.
export const EDU_QUIZZES: Record<EduQuizGroup, EduQuizOwn[]> = {
  programme: [
    {
      slug: "europe",
      name: msg`myPolitics Europa 3.0 – Jakiej Europy chcesz?`,
      description: msg`Jak powinna wyglądać Europa przyszłości? Odpowiedz na pytania o integrację, gospodarkę, wartości, klimat, migrację, demokrację i bezpieczeństwo. Zobacz, do których europejskich nurtów myślenia jest Ci najbliżej.`,
    },
    {
      slug: "local-government",
      name: msg`Samorząd: Jak urządziłbyś swoją Małą Ojczyznę?`,
      description: msg`Wciel się w projektanta ustroju swojej gminy i zdecyduj, kto powinien mieć decydujący głos w Twojej Małej Ojczyźnie: mieszkańcy, rada czy wójt? Odpowiedz na 50 pytań o samorząd i sprawdź, która z 6 Tożsamości Samorządowych jest Ci najbliższa.`,
    },
    {
      slug: "history",
      name: msg`Quiz historyczny „Dylematy przeszłości”`,
      description: msg`Spróbuj spojrzeć na historię oczami ludzi, którzy musieli podejmować trudne decyzje, nie znając ich przyszłych konsekwencji. Sprawdź, jak oceniasz historyczne wybory i czy w obliczu dylematów bliżej Ci do kompromisu czy walki o ideały.`,
    },
  ],
  partners: [
    {
      slug: "civil-defence-in-a-crisis",
      name: msg`Nie ucz się tego w kryzysie - obrona cywilna`,
      description: msg`Fundacja Cicha Noc`,
    },
    {
      slug: "witkacy-uncovered",
      name: msg`Witkacy bez tajemnic`,
      description: msg`Fundacja Cicha Noc`,
    },
    {
      slug: "small-gesture-big-change",
      name: msg`Mały gest, wielka zmiana - jak możesz pomagać?`,
      description: msg`Fundacja Cicha Noc`,
    },
    {
      slug: "world-leaders",
      name: msg`Czy rozpoznasz przywódców państw świata?`,
      description: msg`Stowarzyszenie Nowa Polska Organizacja`,
    },
    {
      slug: "do-you-know-poland",
      name: msg`Czy naprawdę znasz Polskę?`,
      description: msg`Stowarzyszenie Nowa Polska Organizacja`,
    },
    {
      slug: "us-states",
      name: msg`Jak dobrze znasz 50 stanów USA?`,
      description: msg`Stowarzyszenie Nowa Polska Organizacja`,
    },
    {
      slug: "youth-councillor-in-practice",
      name: msg`Młodzieżowy radny w praktyce - prawa i możliwości`,
      description: msg`Młodzieżowa Rada Miejska w Łasku`,
    },
  ],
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

// Who the guide is for, from its introduction.
export const EDU_GUIDE_AUDIENCES: EduCardItem[] = [
  {
    id: "teachers",
    icon: "recipients",
    heading: msg`Nauczyciele WOS`,
    text: msg`Quiz jako wprowadzenie do tematu, podsumowanie albo punkt wyjścia do dyskusji na lekcji.`,
  },
  {
    id: "student-councils",
    icon: "purpose",
    heading: msg`Samorządy uczniowskie`,
    text: msg`Warsztaty, debaty i dni tematyczne, poznawanie opinii uczniów, przygotowanie do wyborów w szkole.`,
  },
  {
    id: "youth-councils",
    icon: "rights",
    heading: msg`Rady młodzieżowe`,
    text: msg`Wdrożenie nowych radnych i rozmowa o potrzebach młodych mieszkańców przed konsultacjami.`,
  },
  {
    id: "organisations",
    icon: "service",
    heading: msg`Organizacje pozarządowe`,
    text: msg`Na początku projektu - diagnoza, w trakcie - wprowadzenie do tematu, na końcu - ewaluacja.`,
  },
];

// The chapters of the guide, one sentence each.
export const EDU_GUIDE_CHAPTERS: EduCardItem[] = [
  {
    id: "who",
    icon: "recipients",
    heading: msg`Dla kogo i po co`,
    text: msg`Dla nauczycieli WOS, opiekunów samorządów i liderów organizacji młodzieżowych.`,
  },
  {
    id: "platform",
    icon: "service",
    heading: msg`Jak działa myPolitics`,
    text: msg`Jak powstają pytania i wyniki, i czego quiz nie mówi o człowieku.`,
  },
  {
    id: "educational-quizzes",
    icon: "rules",
    heading: msg`Czym są quizy edukacyjne`,
    text: msg`Quiz, który uczy: każde pytanie ma wyjaśnienie tematu.`,
  },
  {
    id: "in-class",
    icon: "time",
    heading: msg`Quiz w klasie krok po kroku`,
    text: msg`Przygotowanie, wypełnienie i zebranie wyników w 45 minut.`,
  },
  {
    id: "conversation",
    icon: "protection",
    heading: msg`Rozmowa o poglądach`,
    text: msg`Jak prowadzić dyskusję bezpiecznie i neutralnie.`,
  },
  {
    id: "results",
    icon: "data",
    heading: msg`Jak czytać wyniki`,
    text: msg`Co znaczą osie i dopasowania, i jak omówić je z grupą.`,
  },
];

// What a student takes from a lesson, from the scenarios' aims.
export const EDU_GUIDE_OUTCOMES: EduCardItem[] = [
  {
    id: "own-views",
    icon: "purpose",
    heading: msg`Nazywa swoje poglądy`,
    text: msg`Wie, co myśli o temacie i dlaczego - a nie tylko, co o nim wie.`,
  },
  {
    id: "curriculum",
    icon: "rules",
    heading: msg`Zna temat z podstawy WOS`,
    text: msg`Na przykład prawa obywatela UE albo zadania samorządu gminnego.`,
  },
  {
    id: "dialogue",
    icon: "contact",
    heading: msg`Rozmawia z innymi`,
    text: msg`Uzasadnia swoje stanowisko i słucha argumentów osób o innym zdaniu.`,
  },
];

// What the survey studies, from its outline.
export const EDU_SURVEY_AREAS: EduCardItem[] = [
  {
    id: "elections",
    icon: "rights",
    heading: msg`Udział w wyborach`,
    text: msg`Czy i dlaczego młodzi głosują, a co ich od tego odciąga.`,
  },
  {
    id: "local",
    icon: "purpose",
    heading: msg`Zaangażowanie lokalne`,
    text: msg`Samorząd, rady młodzieżowe, sprawy najbliższej okolicy.`,
  },
  {
    id: "rights",
    icon: "rules",
    heading: msg`Prawa obywatelskie`,
    text: msg`Co młodzi wiedzą o swoich prawach i jak z nich korzystają.`,
  },
  {
    id: "trust",
    icon: "protection",
    heading: msg`Zaufanie do instytucji`,
    text: msg`Komu ufają, a komu nie - od szkoły po państwo.`,
  },
  {
    id: "attitudes",
    icon: "changes",
    heading: msg`Postawy zaangażowane i bierne`,
    text: msg`Co sprawia, że ktoś działa, a ktoś zostaje z boku.`,
  },
];

// When the survey's work happens.
export const EDU_SURVEY_TIMELINE: EduCardItem[] = [
  {
    id: "questionnaire",
    icon: "rules",
    heading: msg`Grudzień 2026`,
    text: msg`Metodologia i kwestionariusz, start zbierania odpowiedzi.`,
  },
  {
    id: "collection",
    icon: "recipients",
    heading: msg`Do 2027`,
    text: msg`Zbieramy odpowiedzi - celem jest 20 000+ osób w wieku 15-29 lat.`,
  },
  {
    id: "report",
    icon: "data",
    heading: msg`2027`,
    text: msg`Raport i otwarte dane na data.mypolitics.pl - do samodzielnej analizy.`,
  },
];
