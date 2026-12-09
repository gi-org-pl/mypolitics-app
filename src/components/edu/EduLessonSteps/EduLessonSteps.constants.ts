import { msg } from "@lingui/core/macro";

import type { EduLessonStepItem } from "./EduLessonStep/EduLessonStep.types";

// The steps of a lesson with a quiz, from the guide's chapter on running a
// quiz in class.
export const EDU_LESSON_STEPS: EduLessonStepItem[] = [
  {
    id: "preparation",
    title: msg`Przygotowanie`,
    text: msg`Wybierasz cel lekcji i quiz, rozwiązujesz go sam, sprawdzasz, czy uczniowie mają telefony lub komputery.`,
  },
  {
    id: "introduction",
    title: msg`Wprowadzenie`,
    text: msg`Mówisz, po co jest quiz i że nikt nie będzie oceniany za poglądy. Ustalacie zasady rozmowy.`,
  },
  {
    id: "quiz",
    title: msg`Quiz - ok. 10 minut`,
    text: msg`Uczniowie odpowiadają sami, we własnym tempie. Każde pytanie ma wyjaśnienie tematu.`,
  },
  {
    id: "discussion",
    title: msg`Omówienie wyników`,
    text: msg`Rozmawiacie o pytaniach, które były trudne, i o różnych stanowiskach - bez wskazywania, które jest właściwe.`,
  },
];
