import { msg } from "@lingui/core/macro";

import type { InfoCardsItem } from "../InfoCards/InfoCards.types";

// The uses of the educational quizzes, from the guide's chapter on them.
export const EDU_USES: InfoCardsItem[] = [
  {
    id: "lesson",
    icon: "recipients",
    heading: msg`Na lekcji WOS`,
    text: msg`45 minut: quiz na telefonach, wspólne omówienie wyników i karta pracy.`,
  },
  {
    id: "student-council",
    icon: "purpose",
    heading: msg`W samorządzie uczniowskim`,
    text: msg`Debata albo dzień tematyczny - i poznanie zdania uczniów przed decyzją.`,
  },
  {
    id: "youth-council",
    icon: "rights",
    heading: msg`W radzie młodzieżowej`,
    text: msg`Przed konsultacjami: o co młodzi mieszkańcy chcą zapytać gminę.`,
  },
  {
    id: "organisation",
    icon: "service",
    heading: msg`W organizacji`,
    text: msg`Diagnoza na start projektu, warsztat w trakcie, ewaluacja na koniec.`,
  },
  {
    id: "own-quiz",
    icon: "changes",
    heading: msg`Własny quiz`,
    text: msg`Szkoła, rada lub organizacja może zrobić z nami quiz na swój temat - i dostać zbiorcze wyniki.`,
  },
  {
    id: "for-yourself",
    icon: "data",
    heading: msg`Dla siebie`,
    text: msg`Każde pytanie ma wyjaśnienie: uczysz się tematu i od razu wyrabiasz sobie zdanie.`,
  },
];
