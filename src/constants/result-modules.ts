import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { ResultModuleType } from "@/types/results";
import type { TranslatedText } from "@/types/text";

// The name of the comparison with the orientations of a quiz's header, on its
// tab, by the slug of the quiz: what the quiz compares with, as the old site
// named it. A parameter of the app alone - the API does not hold it - so it is
// not part of any list: it is added to the header of the quiz when the quiz is
// read, wherever the header comes from. A quiz whose list has no header
// (2137values) has no comparison, so it has no name here.
export const QUIZ_COMPARE_LABELS: Record<string, TranslatedText> = {
  "qt-2025": { pl: "Z tożsamością", en: "With an identity" },
  prezydencki2025: { pl: "Z kandydatem", en: "With a candidate" },
  "wyborczy-2023": { pl: "Z komitetem", en: "With a committee" },
  "warszawski-radar-wyborczy": { pl: "Z kandydatem", en: "With a candidate" },
  "eurowyborczy-2024": { pl: "Z komitetem", en: "With a committee" },
  "polityka-usa-2022": { pl: "Z partią", en: "With a party" },
  "600-pytan": { pl: "Z ideologią", en: "With an ideology" },
  "test-polityczny-lat-90": { pl: "Z partią", en: "With a party" },
  "kraje-starozytne": { pl: "Z państwem", en: "With a state" },
  "preferencje-muzyczne": {
    pl: "Z typem słuchacza",
    en: "With a listener type",
  },
  "test-meskosci": { pl: "Z typem", en: "With a type" },
  "test-filozoficzny": {
    pl: "Z nurtem filozoficznym",
    en: "With a school of philosophy",
  },
  "test-na-orientacje-seksualna": {
    pl: "Z orientacją",
    en: "With an orientation",
  },
};

// What each module type shows, in one short line under its name where an
// author picks a module (the editor's add-module menu and the landing pages of
// the editor). A new type adds a line here.
export const ADD_MODULE_LINES: Record<ResultModuleType, MessageDescriptor> = {
  header: msg`Najlepszy wynik z obrazkiem i opisem`,
  single_axis: msg`Pasek od 0 do 100% dla jednej orientacji`,
  double_axis: msg`Dwie przeciwne strony i wynik między nimi`,
  multi_axis: msg`Kilka osi jedna pod drugą`,
  horizontal_bar: msg`Orientacje od najlepiej dopasowanej`,
  nolan_chart: msg`Mapa z dwóch osi`,
  archetype: msg`Najlepszy wynik jako postać z opisem`,
  traits: msg`Cechy zdobyte w odpowiedziach`,
};
