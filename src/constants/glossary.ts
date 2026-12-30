import { msg } from "@lingui/core/macro";

import type { GlossaryEntry, GlossaryEntryId } from "@/types/glossary";
import type { ResultModuleType } from "@/types/results";

// The glossary of the whole app, in the order it is listed: the words of
// making a quiz, then the result module types. The text of a module type is
// also what its info dialog on the results says (#546): what the module
// computes and how to read it, in words that fit a quiz on any topic, so
// nothing in it is about one quiz or one subject.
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
    text: msg`Obrazek orientacji na kole w jej kolorze: postać, sylwetka albo ikona. Pojawia się w nagłówku wyniku, w rankingu, na kompasie i w przyborniku.`,
  },
  {
    id: "symbol",
    group: "quiz",
    term: msg`Symbol`,
    text: msg`Ikona w znaczku postaci albo sylwetki, np. rower albo liść, z tego samego zestawu co ikony orientacji. Pierwsze pasują do nazwy orientacji.`,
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
    text: msg`Mapa z dwóch osi: poziomej i pionowej. Na każdej osi liczy się, jaką część możliwych punktów zdobyła każda ze stron, a różnica między nimi wyznacza położenie punktu. Im dalej od środka leży punkt, tym wyraźniej wynik skłania się ku stronom osi, a ćwiartka mówi, ku którym.`,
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
    text: msg`Pokazuje możliwy wynik quizu z najwyższym procentem dopasowania, z jego obrazkiem i opisem. Procent to punkty zdobyte w odpowiedziach podzielone przez najwięcej punktów, jakie ten wynik mógł zdobyć w quizie. Poniżej 50% nagłówek nie mówi o dopasowaniu, chyba że autor quizu zdecydował inaczej.`,
  },
  {
    id: "module-ranking",
    group: "results",
    term: msg`Ranking`,
    text: msg`Lista możliwych wyników quizu. Jeśli mają procenty, idą od najlepiej do najsłabiej dopasowanego. Procent to punkty zdobyte w odpowiedziach podzielone przez najwięcej punktów, jakie ten wynik mógł zdobyć w quizie. Gdy lista jest podzielona na kategorie pytań, procenty w każdej liczą się tylko z jej pytań.`,
  },
  {
    id: "module-single-axis",
    group: "results",
    term: msg`Pojedyncza oś`,
    text: msg`Pasek od 0 do 100% dla jednego możliwego wyniku quizu. Jego długość to punkty zdobyte w odpowiedziach podzielone przez najwięcej punktów, jakie ten wynik mógł zdobyć. Pionowa kreska, jeśli jest, to punkt odniesienia wybrany przez autora quizu.`,
  },
  {
    id: "module-two-sided-axis",
    group: "results",
    term: msg`Oś dwustronna`,
    text: msg`Oś z dwiema przeciwnymi stronami. Dla każdej liczy się, jaką część możliwych punktów zdobyła w odpowiedziach. Pasek pokazuje proporcję między stronami, więc oba procenty dają razem 100%. Wynik jest bliżej tej strony, która ma wyższy procent.`,
  },
  {
    id: "module-axis-set",
    group: "results",
    term: msg`Zestaw osi`,
    text: msg`Kilka osi z dwiema przeciwnymi stronami, jedna pod drugą, czasem pogrupowanych według kategorii pytań. Każdą czyta się tak samo: pasek pokazuje proporcję między stronami, oba procenty dają razem 100%, a wynik jest bliżej strony z wyższym procentem.`,
  },
  {
    id: "module-archetype",
    group: "results",
    term: msg`Archetyp`,
    text: msg`Możliwy wynik quizu z najwyższym procentem dopasowania, pokazany jako postać z opisem. Od 80% to dopasowanie, od 50% dopasowanie częściowe, od 26% słabe. Pozostałe wyniki z ich procentami można rozwinąć w rankingu.`,
  },
  {
    id: "module-traits",
    group: "results",
    term: msg`Cechy`,
    text: msg`Cechy, które można zdobyć w quizie. Cechę zdobywa się, gdy każde pytanie, które jej dotyczy, ma odpowiedź dającą jej najwięcej punktów. Pominięte pytanie odbiera cechę.`,
  },
];

// What a ranking is when none of its results has a percent, such as the
// parties linked to an identity.
export const RANKING_WITHOUT_VALUES_TEXT = msg`Lista możliwych wyników quizu. Kolejność nie mówi, który pasuje najlepiej.`;

// The same for axes whose sides are read separately.
export const SEPARATE_AXIS_TEXTS = {
  double_axis: msg`Oś z dwiema przeciwnymi stronami. Każda strona ma swój procent: punkty zdobyte w odpowiedziach podzielone przez najwięcej punktów, jakie ta strona mogła zdobyć. Wynik jest bliżej tej strony, która ma wyższy procent.`,
  multi_axis: msg`Kilka osi z dwiema przeciwnymi stronami, jedna pod drugą, czasem pogrupowanych według kategorii pytań. Każdą czyta się tak samo: każda strona ma swój procent, a wynik jest bliżej strony z wyższym procentem.`,
};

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
