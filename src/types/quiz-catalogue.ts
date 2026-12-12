import type { MessageDescriptor } from "@lingui/core";

import type { AvatarValue } from "@/types/avatar";

import type { QuizCategory } from "@/types/home";
import type { QuizSpecialTag, QuizTag } from "@/types/quiz-tags";

// What a quiz tells a person about themselves: the filters of the quiz
// lists offer these.
export type QuizResultKind = "identity" | "ideology" | "party" | "candidate";

// The orders a quiz list can be sorted in.
export type QuizSort = "popular" | "newest" | "shortest";

// One orientation of a quiz as a card draws it: a disc in its colour with
// its image, named for the card's accessible description.
export interface QuizCatalogueOrientation {
  name: string;
  color?: string;
  imageUrl?: string;
  avatar?: AvatarValue; // a quiz made in the editor draws its avatars; wins over the image
}

// One fact of a quiz as a card or a band shows it: short on the chip, in full
// for assistive technology.
export interface QuizCatalogueFact {
  key: "questions" | "takers" | "time";
  icon: string; // the address of its icon
  label: string; // "102", "398 tys.", "15 min"
  accessibleLabel: string; // "102 pytania", "398 tys. rozwiązań", "ok. 15 min"
}

// What a quiz's own data says about it, read from the quiz once and kept
// with the app (src/constants/quiz-catalogue-data.ts) so that a list of
// quizzes needs none of them loaded.
export interface QuizCatalogueData {
  questionCount: number;
  minutes?: number; // the average time of the whole quiz
  takers?: number; // how many times the quiz was solved, when the API says
  publishedAt?: string; // ISO date the quiz was first published
  colors: string[]; // the quiz's own colours, as QuizBackground takes them
  resultKinds: QuizResultKind[];
  orientations: QuizCatalogueOrientation[]; // at most 16, in the quiz's order
}

// A quiz of the lists: its data and what only the app knows about it. Texts
// are message descriptors, translated by the component that shows them.
export interface QuizCatalogueEntry extends QuizCardEntry {
  category: QuizCategory;
  tags: QuizTag[]; // its topics, which the filters offer
  specialTags?: QuizSpecialTag[]; // what places of the app pick it by; not topics
}

// A quiz as its card draws it: everything of a catalogue entry but the
// category of the tabs, which the card never reads. The quizzes of the
// educational section are cards without a category.
export interface QuizCardEntry extends QuizCatalogueData {
  slug: string;
  name: MessageDescriptor;
  description?: MessageDescriptor;
  logoUrl?: string; // a logo that replaces the name as the title
  isExample?: boolean; // an example of what the editor makes, published nowhere: its card leads nowhere
}
