import { msg } from "@lingui/core/macro";

import type {
  EduCardItem,
  EduDownload,
  EduScenario,
  EduSurveyState,
} from "@/types/edu";

// Where the files of the section are kept (the asset bucket's prefix of the
// section).
export const EDU_FILES_URL = "https://assets.mypolitics.pl/assets/library/edu";

// The files of the guide page, in its order, with the sizes of the files as
// uploaded.
export const EDU_DOWNLOADS: EduDownload[] = [
  {
    id: "guide",
    name: msg`Poradnik myPolitics dla nauczycieli i NGO`,
    format: "PDF",
    sizeBytes: 22_453_008,
    url: `${EDU_FILES_URL}/guide.pdf`,
  },
  {
    id: "infographics",
    name: msg`Infografiki do wyświetlenia na lekcji`,
    format: "ZIP",
    sizeBytes: 1_102_090,
    url: `${EDU_FILES_URL}/infographics.zip`,
  },
  {
    id: "worksheet",
    name: msg`Karty pracy do scenariuszy 1-3`,
    format: "PDF",
    sizeBytes: 1_849_737,
    url: `${EDU_FILES_URL}/worksheet.pdf`,
  },
  {
    id: "poster",
    name: msg`Plakat „Poznaj siebie i innych”`,
    format: "PDF",
    sizeBytes: 69_799,
    url: `${EDU_FILES_URL}/poster.pdf`,
  },
  {
    id: "scenario-neighbours",
    name: msg`Scenariusz 1: Polska i jej sąsiedzi`,
    format: "PDF",
    sizeBytes: 1_334_914,
    url: `${EDU_FILES_URL}/scenario-neighbours.pdf`,
  },
  {
    id: "worksheet-neighbours",
    name: msg`Karta pracy do scenariusza 1`,
    format: "PDF",
    sizeBytes: 408_407,
    url: `${EDU_FILES_URL}/worksheet-neighbours.pdf`,
  },
  {
    id: "scenario-eu",
    name: msg`Scenariusz 2: UE w praktyce`,
    format: "PDF",
    sizeBytes: 1_462_956,
    url: `${EDU_FILES_URL}/scenario-eu.pdf`,
  },
  {
    id: "worksheet-eu",
    name: msg`Karta pracy do scenariusza 2`,
    format: "PDF",
    sizeBytes: 1_045_182,
    url: `${EDU_FILES_URL}/worksheet-eu.pdf`,
  },
  {
    id: "scenario-municipality",
    name: msg`Scenariusz 3: Młodzi obywatele`,
    format: "PDF",
    sizeBytes: 911_359,
    url: `${EDU_FILES_URL}/scenario-municipality.pdf`,
  },
  {
    id: "worksheet-municipality",
    name: msg`Karta pracy do scenariusza 3`,
    format: "PDF",
    sizeBytes: 398_143,
    url: `${EDU_FILES_URL}/worksheet-municipality.pdf`,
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
    title: msg`UE w praktyce`,
    topic: msg`Polska w Europie`,
    audience: msg`Liceum ogólnokształcące i technikum`,
    minutes: 45,
    scenarioFileId: "scenario-eu",
    worksheetFileId: "worksheet-eu",
  },
  {
    id: "municipality",
    title: msg`Młodzi obywatele`,
    topic: msg`Społeczność lokalna i samorząd terytorialny`,
    audience: msg`Klasa VII szkoły podstawowej`,
    minutes: 45,
    scenarioFileId: "scenario-municipality",
    worksheetFileId: "worksheet-municipality",
  },
];

// The survey has no questionnaire yet: its page announces it and offers no
// start. It becomes `{ state: "live", startPath: PATHS.quiz(slug) }` (the
// address of the survey's quiz) once that quiz is published.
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

// The chapters of the guide after its introduction (which the audiences above
// cover), one sentence each.
export const EDU_GUIDE_CHAPTERS: EduCardItem[] = [
  {
    id: "platform",
    icon: "service",
    heading: msg`Jak działa myPolitics`,
    text: msg`Czym jest platforma i do czego można jej użyć w edukacji obywatelskiej.`,
  },
  {
    id: "educational-quizzes",
    icon: "rules",
    heading: msg`Czym są quizy edukacyjne`,
    text: msg`Do czego służą, jakie są ich rodzaje i jak działa informacja zwrotna.`,
  },
  {
    id: "in-class",
    icon: "time",
    heading: msg`Jak przeprowadzić quiz w klasie`,
    text: msg`Przygotowanie, wprowadzenie, przebieg i podsumowanie quizu.`,
  },
  {
    id: "conversation",
    icon: "protection",
    heading: msg`Jak rozmawiać o poglądach`,
    text: msg`Jak prowadzić dyskusję bezpiecznie i neutralnie.`,
  },
  {
    id: "results",
    icon: "data",
    heading: msg`Jak czytać i omawiać wyniki`,
    text: msg`Wyniki quizów wiedzy i światopoglądowych, osie, wyniki zbiorcze i pytania do dyskusji.`,
  },
  {
    id: "uses",
    icon: "purpose",
    heading: msg`Zastosowanie quizów`,
    text: msg`W samorządzie uczniowskim, organizacjach pozarządowych i radach młodzieżowych.`,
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
