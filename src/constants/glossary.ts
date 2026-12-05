import { msg } from "@lingui/core/macro";

import type { GlossaryEntry } from "@/types/glossary";

// The glossary of the quiz editor, in the order it is listed.
export const GLOSSARY_ENTRIES: readonly GlossaryEntry[] = [
  {
    id: "orientation",
    term: msg`Orientacja`,
    text: msg`Możliwy wynik quizu, np. organizacja, idea, tożsamość albo miejsce. Uczestnik dowiaduje się, do których orientacji mu najbliżej.`,
  },
  {
    id: "orientation-type",
    term: msg`Typ orientacji`,
    text: msg`Grupuje orientacje: organizacja, idea, tożsamość, wartość, styl, postać, miejsce, biegun albo inne. Widzisz tylko typy, które mają orientacje.`,
  },
  {
    id: "avatar",
    term: msg`Awatar`,
    text: msg`Obrazek orientacji na kole w jej kolorze: postać, sylwetka albo emblemat. Pojawia się w nagłówku wyniku, w rankingu, na kompasie i w przyborniku.`,
  },
  {
    id: "symbol",
    term: msg`Symbol`,
    text: msg`Znak w znaczku awatara, np. rower albo liść. Biblioteka ma 60 symboli w 4 kategoriach; pierwsze pasują do nazwy orientacji.`,
  },
  {
    id: "matching",
    term: msg`Dopasowanie`,
    text: msg`Przypisanie orientacji do odpowiedzi. Kto wybierze tę odpowiedź, zbliża się do przypisanych orientacji.`,
  },
  {
    id: "answer-weight",
    term: msg`Waga odpowiedzi`,
    text: msg`Od ×1 do ×4: ile punktów daje odpowiedź. Wynik orientacji to suma punktów podzielona przez największą sumę, jaką ta orientacja może zdobyć w tym quizie.`,
  },
  {
    id: "category",
    term: msg`Kategoria i jej znaczenie`,
    text: msg`Grupa pytań, np. Transport. Znaczenie mnoży punkty wszystkich pytań w kategorii: ¼× prawie się nie liczy, 2× liczy się podwójnie.`,
  },
  {
    id: "axis",
    term: msg`Oś`,
    text: msg`Para przeciwnych stron, np. Miasto pieszych - Miasto kierowców. Wynik pokazuje, do której strony uczestnikowi bliżej.`,
  },
  {
    id: "poles",
    term: msg`Bieguny`,
    text: msg`Orientacje na końcach osi. Na jednym końcu może być kilka orientacji.`,
  },
  {
    id: "compass",
    term: msg`Kompas`,
    text: msg`Mapa z dwóch osi: poziomej i pionowej. Uczestnik widzi swój punkt na mapie.`,
  },
  {
    id: "result-module",
    term: msg`Moduł wyniku`,
    text: msg`Klocek strony z wynikami: nagłówek z liderem, ranking, oś, kompas, archetyp albo cechy.`,
  },
  {
    id: "quiz-languages",
    term: msg`Języki quizu`,
    text: msg`Quiz może mieć kilka wersji językowych. Główny język jest wersją, z której tłumaczysz.`,
  },
];
