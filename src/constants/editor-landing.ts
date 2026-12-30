import { msg } from "@lingui/core/macro";

import type { EditorLandingPersona } from "@/types/editor-landing";

import {
  EDITOR_LANDING_QUIZZES,
  ENERGY_QUIZ,
  GENERAL_LANDING_QUIZZES,
} from "./editor-landing-quizzes";
import {
  EDITOR_LANDING_CREATORS_HEAD,
  EDITOR_LANDING_HEAD,
  EDITOR_LANDING_ORGANISATIONS_HEAD,
  EDITOR_LANDING_TEACHERS_HEAD,
  EDITOR_LANDING_YOUTH_COUNCILS_HEAD,
} from "./page-heads";
import { PATHS } from "./paths";

// The questions every kind of author asks.
const FAQ_PRICE = {
  question: msg`Ile to kosztuje?`,
  answer: msg`Nic. Tworzenie i publikowanie quizów na myPolitics jest bezpłatne.`,
};

const FAQ_AI = {
  question: msg`Muszę umieć programować albo znać się na algorytmach?`,
  answer: msg`Nie. Kopiujesz polecenie do ChatGPT, Claude albo Gemini i opisujesz swój pomysł. AI pisze pytania i dopasowanie odpowiedzi do wyników, a liczenie wyniku robi myPolitics - tak samo jak w naszych quizach.`,
};

const FAQ_REVIEW = {
  question: msg`Kto sprawdza quiz przed publikacją?`,
  answer: msg`Nasz zespół. Sprawdzamy, czy pytania są rzeczowe i nikogo nie obrażają, a wynik da się uczciwie policzyć. Zwykle trwa to do 3 dni. Do tego czasu możesz przejść swój quiz sam.`,
};

const FAQ_SUMMARY = {
  question: msg`Czy zobaczymy zbiorcze wyniki?`,
  answer: msg`Tak. Napiszcie do nas przed startem quizu albo później, a przygotujemy dla Was raport z zebranych wyników.`,
};

const FAQ_NO_ACCOUNT = {
  question: msg`Czy osoby rozwiązujące quiz muszą zakładać konto?`,
  answer: msg`Nie. Quiz rozwiązuje się bez konta, a wynik pojawia się od razu po ostatnim pytaniu.`,
};

export const EDITOR_LANDING_GENERAL: EditorLandingPersona = {
  id: "general",
  path: PATHS.editorLanding,
  head: EDITOR_LANDING_HEAD,
  title: msg`Twój quiz na myPolitics`,
  lead: msg`Przekształć swój pomysł w interaktywną zabawę poprzez quiz.`,
  text: msg`Stworzysz go od zera samemu lub z pomocą AI.`,
  examplesHeading: msg`Przykłady`,
  resultHeading: msg`Tak wygląda wynik`,
  quizzes: GENERAL_LANDING_QUIZZES,
  report: msg`Przygotujemy go dla Ciebie z odpowiedzi Twojej społeczności.`,
  reportQuiz: ENERGY_QUIZ.slug,
  faq: [FAQ_PRICE, FAQ_AI, FAQ_REVIEW, FAQ_NO_ACCOUNT],
  closing: msg`Masz pomysł na quiz? Zrób go dziś`,
};

export const EDITOR_LANDING_ORGANISATIONS: EditorLandingPersona = {
  id: "organisations",
  path: PATHS.editorLandingOrganisations,
  head: EDITOR_LANDING_ORGANISATIONS_HEAD,
  title: msg`Quiz dla Waszej organizacji`,
  lead: msg`Ludzie rozwiązują quiz, dzielą się wynikiem, a Wasz temat dociera dalej.`,
  text: msg`Na kampanię, rekrutację albo warsztat. Pierwszą wersję napisze AI z Waszego opisu.`,
  examplesHeading: msg`Do czego się przyda`,
  resultHeading: msg`Tak wynik zobaczy uczestnik`,
  quizzes: EDITOR_LANDING_QUIZZES.organisations,
  report: msg`Przygotujemy go dla Waszych partnerów i grantodawców.`,
  faq: [
    FAQ_PRICE,
    {
      question: msg`Nie mamy w zespole nikogo technicznego. Damy radę?`,
      answer: msg`Tak. Opisujecie quiz w rozmowie z ChatGPT, Claude albo Gemini, wklejacie odpowiedź w edytorze i macie szkic do poprawek. Nic nie trzeba instalować.`,
    },
    {
      question: msg`Czy quiz może mówić o naszej sprawie?`,
      answer: msg`Tak, może dotyczyć Waszego tematu. Przed publikacją sprawdzamy, czy pytania są rzeczowe i nikogo nie obrażają.`,
    },
    FAQ_SUMMARY,
  ],
  closing: msg`Zróbcie quiz o Waszej sprawie`,
  contactHeading: msg`Chcecie zrobić quiz razem z nami?`,
};

export const EDITOR_LANDING_CREATORS: EditorLandingPersona = {
  id: "creators",
  path: PATHS.editorLandingCreators,
  head: EDITOR_LANDING_CREATORS_HEAD,
  title: msg`Quiz dla Twoich odbiorców`,
  lead: msg`Masz pomysł i ludzi, którzy Cię oglądają. Resztę daje myPolitics.`,
  text: msg`Edytor, liczenie wyników i strona wyniku, którą każdy może pokazać znajomym.`,
  examplesHeading: msg`Pomysły na quiz`,
  resultHeading: msg`Tak wynik zobaczą Twoi odbiorcy`,
  quizzes: EDITOR_LANDING_QUIZZES.creators,
  report: msg`Przygotujemy go do pokazania Twoim widzom.`,
  faq: [
    FAQ_AI,
    {
      question: msg`Czy quiz zostaje mój?`,
      answer: msg`Tak. Możesz go zmieniać, kiedy chcesz. Nowa wersja idzie do sprawdzenia, a do tego czasu działa poprzednia.`,
    },
    {
      question: msg`Czy quiz musi być o polityce?`,
      answer: msg`Nie. Na myPolitics są quizy o muzyce, filozofii i historii. Wystarczy, że wynik coś mówi o tym, kto go rozwiązał.`,
    },
    FAQ_REVIEW,
    FAQ_PRICE,
  ],
  closing: msg`Zrób quiz, którym ludzie się podzielą`,
};

export const EDITOR_LANDING_YOUTH_COUNCILS: EditorLandingPersona = {
  id: "youth-councils",
  path: PATHS.editorLandingYouthCouncils,
  head: EDITOR_LANDING_YOUTH_COUNCILS_HEAD,
  title: msg`Quiz dla młodzieżowej rady`,
  lead: msg`Sprawdźcie, czego chcą młodzi w Waszej gminie, zanim pójdziecie z tym do urzędu.`,
  text: msg`Każdy dostaje swój wynik, a Wy macie od czego zacząć rozmowę na sesji.`,
  examplesHeading: msg`Do czego się przyda`,
  resultHeading: msg`Tak wynik zobaczą młodzi mieszkańcy`,
  quizzes: EDITOR_LANDING_QUIZZES.youthCouncils,
  report: msg`Przygotujemy go dla gminy i szkoły, żeby zobaczyły głos młodych.`,
  faq: [
    FAQ_PRICE,
    FAQ_NO_ACCOUNT,
    {
      question: msg`Czy możemy zrobić quiz o kandydatach do rady?`,
      answer: msg`Tak. Kandydaci odpowiadają na te same pytania, Wy wpisujecie ich odpowiedzi, a uczniowie sprawdzają, z kim mają najwięcej wspólnego. Przed publikacją sprawdzamy, czy pytania są rzeczowe.`,
    },
    {
      question: msg`Czy opiekun rady może zobaczyć quiz przed publikacją?`,
      answer: msg`Tak. Szkic widzicie tylko Wy: możecie go przejść, pokazać opiekunowi i dopiero potem wysłać do sprawdzenia.`,
    },
    FAQ_SUMMARY,
  ],
  closing: msg`Zróbcie quiz przed następną sesją rady`,
  contactHeading: msg`Chcecie zrobić quiz razem z nami?`,
  hasGuide: true,
};

export const EDITOR_LANDING_TEACHERS: EditorLandingPersona = {
  id: "teachers",
  path: PATHS.editorLandingTeachers,
  head: EDITOR_LANDING_TEACHERS_HEAD,
  title: msg`Quiz na Twoją lekcję`,
  lead: msg`Podajesz temat lekcji, a AI układa quiz, który uczniowie zrobią na telefonach.`,
  text: msg`Po kilku minutach każdy ma swój wynik, a klasa ma o czym rozmawiać.`,
  examplesHeading: msg`Pomysły na lekcję`,
  resultHeading: msg`Tak wynik zobaczy uczeń`,
  quizzes: EDITOR_LANDING_QUIZZES.teachers,
  report: msg`Przygotujemy go na początek rozmowy w Twojej klasie.`,
  faq: [
    FAQ_NO_ACCOUNT,
    {
      question: msg`Ile czasu zajmie to na lekcji?`,
      answer: msg`Quiz na 10 pytań uczniowie robią w kilka minut. Resztę lekcji masz na omówienie wyników.`,
    },
    {
      question: msg`Czy to bezpieczne dla szkoły?`,
      answer: msg`Każdy quiz sprawdzamy przed publikacją: pytania mają być rzeczowe i nikogo nie obrażać.`,
    },
    {
      question: msg`Są gotowe materiały?`,
      answer: msg`Tak. Quizy edukacyjne, poradnik i scenariusze lekcji znajdziesz w myPolitics Edu.`,
    },
    FAQ_PRICE,
  ],
  closing: msg`Zrób quiz na następną lekcję`,
  hasGuide: true,
};

// The kinds of author the general page leads to, in its order, each with what
// the report of the collected results is for there.
export const EDITOR_LANDING_AUDIENCES = [
  {
    persona: EDITOR_LANDING_TEACHERS,
    name: msg`Nauczyciele`,
    text: msg`Edukacja poprzez zabawę.`,
    reportUse: msg`Na początek rozmowy`,
  },
  {
    persona: EDITOR_LANDING_YOUTH_COUNCILS,
    name: msg`Rady młodzieżowe`,
    text: msg`Poznaj głos lokalnej społeczności.`,
    reportUse: msg`Dla gminy i szkoły`,
  },
  {
    persona: EDITOR_LANDING_ORGANISATIONS,
    name: msg`Organizacje`,
    text: msg`Zwiększ wpływ kampanii bądź warsztatu.`,
    reportUse: msg`Dla grantodawców`,
  },
  {
    persona: EDITOR_LANDING_CREATORS,
    name: msg`Twórcy`,
    text: msg`Quiz dla widzów, czytelników albo Twojej społeczności.`,
    reportUse: msg`Dla widzów`,
  },
] as const;
