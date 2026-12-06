import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { DraftList } from "@/types/quiz-draft";

// The summary's rows, in the one order of every way to start; the language
// comes last.
export const SUMMARY_ROWS: readonly {
  part: DraftList;
  name: MessageDescriptor;
  hint: MessageDescriptor;
}[] = [
  {
    part: "questions",
    name: msg`Pytania`,
    hint: msg`pytania z odpowiedziami`,
  },
  { part: "categories", name: msg`Kategorie`, hint: msg`grupy pytań` },
  { part: "orientations", name: msg`Orientacje`, hint: msg`możliwe wyniki` },
  { part: "axes", name: msg`Osie`, hint: msg`pary przeciwnych stron` },
  {
    part: "resultModules",
    name: msg`Moduły wyników`,
    hint: msg`klocki strony z wynikiem`,
  },
];
