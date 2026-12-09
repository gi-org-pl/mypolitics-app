import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { AiReplyProblemCode } from "@/types/ai-authoring";
import { CopyOutcome } from "@/types/common";
import type { DraftList } from "@/types/quiz-draft";

// How many problems the list shows before it says how many more there are.
// The request for the assistant carries all of them.
export const VISIBLE_PROBLEMS = 6;

type Detail = { field?: string; value?: string };

// Problems of the reply as a whole: a sentence each, with no place.
export const REPLY_PROBLEM_MESSAGES: Partial<
  Record<AiReplyProblemCode, (detail: Detail) => MessageDescriptor>
> = {
  empty: () => msg`Wklej odpowiedź AI.`,
  "too-large": () => msg`Ten tekst jest za długi, by był quizem.`,
  "no-json": () => msg`W tej odpowiedzi nie ma quizu zapisanego w JSON.`,
  "not-json": () =>
    msg`Zapis JSON w tej odpowiedzi jest uszkodzony albo ucięty.`,
  "not-a-quiz": () => msg`To nie jest quiz w formacie edytora.`,
  "newer-version": ({ value }) =>
    msg`Ten quiz zapisano w nowszej wersji formatu (${value}), niż zna edytor.`,
};

// Problems of one part: what is wrong with which field, after the place.
export const PART_PROBLEM_MESSAGES: Record<
  AiReplyProblemCode,
  (detail: Detail) => MessageDescriptor
> = {
  empty: () => msg`brak treści`,
  "too-large": () => msg`za długi tekst`,
  "no-json": () => msg`brak zapisu JSON`,
  "not-json": () => msg`uszkodzony zapis JSON`,
  "not-a-quiz": ({ field }) => msg`pole „${field}” nie jest listą`,
  "newer-version": ({ value }) => msg`nowsza wersja formatu (${value})`,
  "duplicate-id": ({ value }) => msg`id „${value}” się powtarza`,
  "unknown-orientation": ({ field, value }) =>
    msg`${field} wskazuje orientację „${value}”, której nie ma w quizie`,
  "unknown-category": ({ field, value }) =>
    msg`${field} wskazuje kategorię „${value}”, której nie ma w quizie`,
  "unknown-axis": ({ field, value }) =>
    msg`${field} wskazuje oś „${value}”, której nie ma w quizie`,
  "unknown-value": ({ field, value }) =>
    msg`${field} ma nieznaną wartość „${value}”`,
  "invalid-field": ({ field, value }) => msg`${field} ma złą wartość: ${value}`,
};

// A part written wrong as a whole: not an object, so no field is named.
export const WHOLE_PART_MESSAGE = (value?: string) => msg`zły zapis: ${value}`;

// The place of a problem: the part, by its number from 1.
export const PLACE_MESSAGES: Record<
  DraftList,
  (number: number) => MessageDescriptor
> = {
  orientations: (number) => msg`Orientacja ${number}`,
  categories: (number) => msg`Kategoria ${number}`,
  questions: (number) => msg`Pytanie ${number}`,
  axes: (number) => msg`Oś ${number}`,
  resultModules: (number) => msg`Moduł wyników ${number}`,
};

export const ANSWER_PLACE_MESSAGE = (number: number, answer: number) =>
  msg`Pytanie ${number}, odpowiedź ${answer}`;

// A problem of the quiz's own fields, which have no number.
export const QUIZ_PLACE_MESSAGE = msg`Quiz`;

// How the last copy of the problems ended, said under the action.
export const FIX_COPY_STATUS: Record<CopyOutcome, MessageDescriptor> = {
  [CopyOutcome.Copied]: msg`Skopiowano. Wklej błędy w czacie z AI.`,
  [CopyOutcome.Failed]: msg`Przeglądarka nie pozwoliła skopiować. Zaznacz błędy i skopiuj je ręcznie.`,
};

export const FIX_COPY_STATUS_CLASS_NAME: Record<CopyOutcome, string> = {
  [CopyOutcome.Copied]: "text-sm leading-5 text-gi-primary/70",
  [CopyOutcome.Failed]: "text-sm leading-5 text-gi-red",
};

// The message for the assistant, before the list of problems.
export const FIX_REQUEST_MESSAGE = msg`Edytor quizów myPolitics nie przyjął quizu. Popraw te błędy i wyślij jeszcze raz cały quiz w jednym bloku json:`;
