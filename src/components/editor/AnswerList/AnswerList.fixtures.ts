import type { AnswerListItem } from "./AnswerList.types";

// The four steps of the agreement scale with their default weights, as the
// scale action adds them. Fixture data in the source language.
export const SCALE_ANSWERS: AnswerListItem[] = [
  {
    id: "a1",
    text: "Zdecydowanie się zgadzam",
    step: "agree_strongly",
    weight: 2,
  },
  { id: "a2", text: "Zgadzam się", step: "agree", weight: 1 },
  { id: "a3", text: "Nie zgadzam się", step: "disagree", weight: 1 },
  {
    id: "a4",
    text: "Zdecydowanie się nie zgadzam",
    step: "disagree_strongly",
    weight: 2,
  },
];

// Custom answers of a question about getting to work, one of them blank
// and one with an imported weight.
export const CUSTOM_ANSWERS: AnswerListItem[] = [
  { id: "c1", text: "Rowerem", step: null, weight: 1 },
  {
    id: "c2",
    text: "Komunikacją miejską, nawet jeśli jedzie się dłużej niż samochodem",
    step: null,
    weight: 6,
  },
  { id: "c3", text: "", step: null, weight: 1 },
];
