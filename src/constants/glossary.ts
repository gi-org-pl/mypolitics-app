import { msg } from "@lingui/core/macro";

import type { GlossaryEntry, GlossaryEntryId } from "@/types/glossary";
import type { ResultModuleType } from "@/types/results";

// The glossary of the whole app, in the order it is listed: the words of
// making a quiz, then the result module types.
export const GLOSSARY_ENTRIES: readonly GlossaryEntry[] = [
  {
    id: "orientation",
    group: "quiz",
    term: msg`Orientacja`,
    text: msg`Możliwy wynik quizu, np. organizacja, idea, tożsamość albo miejsce. Uczestnik dowiaduje się, do których orientacji mu najbliżej.`,
  },
  {
    id: "orientation-type",
    group: "quiz",
    term: msg`Typ orientacji`,
    text: msg`Grupuje orientacje: organizacja, idea, tożsamość, wartość, styl, postać, miejsce, biegun albo inne. Widzisz tylko typy, które mają orientacje.`,
  },
  {
    id: "avatar",
    group: "quiz",
    term: msg`Awatar`,
    text: msg`Obrazek orientacji na kole w jej kolorze: postać, sylwetka albo emblemat. Pojawia się w nagłówku wyniku, w rankingu, na kompasie i w przyborniku.`,
  },
  {
    id: "symbol",
    group: "quiz",
    term: msg`Symbol`,
    text: msg`Znak w znaczku awatara, np. rower albo liść. Biblioteka ma 60 symboli w 4 kategoriach; pierwsze pasują do nazwy orientacji.`,
  },
  {
    id: "matching",
    group: "quiz",
    term: msg`Dopasowanie`,
    text: msg`Przypisanie orientacji do odpowiedzi. Kto wybierze tę odpowiedź, zbliża się do przypisanych orientacji.`,
  },
  {
    id: "answer-weight",
    group: "quiz",
    term: msg`Waga odpowiedzi`,
    text: msg`Od ×1 do ×4: ile punktów daje odpowiedź. Wynik orientacji to suma punktów podzielona przez największą sumę, jaką ta orientacja może zdobyć w tym quizie.`,
  },
  {
    id: "category",
    group: "quiz",
    term: msg`Kategoria i jej znaczenie`,
    text: msg`Grupa pytań, np. Transport. Znaczenie mnoży punkty wszystkich pytań w kategorii: ¼× prawie się nie liczy, 2× liczy się podwójnie.`,
  },
  {
    id: "axis",
    group: "quiz",
    term: msg`Oś`,
    text: msg`Para przeciwnych stron, np. Miasto pieszych - Miasto kierowców. Wynik pokazuje, do której strony uczestnikowi bliżej.`,
  },
  {
    id: "poles",
    group: "quiz",
    term: msg`Bieguny`,
    text: msg`Orientacje na końcach osi. Na jednym końcu może być kilka orientacji.`,
  },
  {
    id: "compass",
    group: "results",
    term: msg`Kompas`,
    text: msg`Mapa z dwóch osi: poziomej i pionowej. Uczestnik widzi swój punkt na mapie.`,
  },
  {
    id: "result-module",
    group: "quiz",
    term: msg`Moduł wyniku`,
    text: msg`Klocek strony z wynikami: nagłówek, ranking, pojedyncza oś, oś dwustronna, zestaw osi, kompas, archetyp albo cechy.`,
  },
  {
    id: "quiz-languages",
    group: "quiz",
    term: msg`Języki quizu`,
    text: msg`Quiz może mieć kilka wersji językowych. Główny język jest wersją, z której tłumaczysz.`,
  },
  {
    id: "module-header",
    group: "results",
    term: msg`Nagłówek`,
    text: msg`Pierwszy moduł wyników: orientacja, do której uczestnikowi najbliżej, z jej awatarem i opisem.`,
  },
  {
    id: "module-ranking",
    group: "results",
    term: msg`Ranking`,
    text: msg`Orientacje od najbliższej do najdalszej, każda z wynikiem w procentach.`,
  },
  {
    id: "module-single-axis",
    group: "results",
    term: msg`Pojedyncza oś`,
    text: msg`Wynik jednej orientacji na skali od 0 do 100%.`,
  },
  {
    id: "module-two-sided-axis",
    group: "results",
    term: msg`Oś dwustronna`,
    text: msg`Jedna oś z dwoma przeciwnymi stronami. Znacznik pokazuje, do której strony uczestnikowi bliżej.`,
  },
  {
    id: "module-axis-set",
    group: "results",
    term: msg`Zestaw osi`,
    text: msg`Kilka osi jedna pod drugą, każda ze znacznikiem wyniku uczestnika.`,
  },
  {
    id: "module-archetype",
    group: "results",
    term: msg`Archetyp`,
    text: msg`Orientacja najbliższa uczestnikowi, pokazana jako postać z opisem.`,
  },
  {
    id: "module-traits",
    group: "results",
    term: msg`Cechy`,
    text: msg`Cechy orientacji, do których uczestnikowi najbliżej, wypisane jako krótkie hasła.`,
  },
];

// The entry that explains each result module type: the same words in the
// editor's glossary and in the results' explanation of a module.
export const RESULT_MODULE_GLOSSARY_ENTRY: Record<
  ResultModuleType,
  GlossaryEntryId
> = {
  header: "module-header",
  horizontal_bar: "module-ranking",
  single_axis: "module-single-axis",
  double_axis: "module-two-sided-axis",
  multi_axis: "module-axis-set",
  nolan_chart: "compass",
  archetype: "module-archetype",
  traits: "module-traits",
};
