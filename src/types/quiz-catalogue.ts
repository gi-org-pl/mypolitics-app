import type { MessageDescriptor } from "@lingui/core";

import type { AvatarValue } from "@/types/avatar";

import type { QuizCategory } from "@/types/home";
import type { OrientationType } from "@/types/orientation";
import type { QuizRanking } from "@/types/quiz-score";
import type { QuizSpecialTag, QuizTag } from "@/types/quiz-tags";

// What a quiz tells a person about themselves: the filters of the quiz
// lists offer these.
export type QuizResultKind = "identity" | "ideology" | "party" | "candidate";

// The orders a quiz list can be sorted in; `recommended` is that of the quality
// score (`getQuizScore`).
export type QuizSort = "recommended" | "popular" | "newest" | "shortest";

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

// What a quiz's own data says about it.
export interface QuizCatalogueData {
  questionCount: number;
  minutes?: number; // the average time of the whole quiz
  takers?: number; // how many times the quiz was solved, when the API says
  publishedAt?: string; // ISO date the quiz was first published
  colors: string[]; // the quiz's own colours, as QuizBackground takes them
  resultKinds: QuizResultKind[];
  orientations: QuizCatalogueOrientation[]; // at most 16, in the quiz's order
}

// A text of a quiz: as the API sends it, in the language the quiz is written
// in, or a message of the app, translated by the component that shows it
// (`readQuizText`).
export type QuizText = MessageDescriptor | string;

// A quiz of the lists: its data, its texts and what the lists pick it by.
export interface QuizCatalogueEntry extends QuizCardEntry {
  category: QuizCategory;
  tags: QuizTag[]; // its topics, which the filters offer
  specialTags?: QuizSpecialTag[]; // what places of the app pick it by; not topics
  completionRate?: number; // finished / started, 0 to 1, when the API gives it
  rating?: number; // the average mark of its takers, 0 to 10, when the API gives it
  ranking?: QuizRanking; // its place in the recommended order (`withQuizRanking`)
}

// A quiz as its card draws it: everything of a catalogue entry but the
// category of the tabs, which the card never reads. The quizzes of the
// educational section are cards without a category.
export interface QuizCardEntry extends QuizCatalogueData {
  slug: string;
  projectId?: string; // the project of a quiz of the API: what its progress is kept under
  name: QuizText;
  description?: QuizText;
  logoUrl?: string; // a logo that replaces the name as the title
  isExample?: boolean; // an example of what the editor makes, published nowhere: its card leads nowhere
}

// A quiz of the lists as the API gives it (`getQuizCatalogue`).
export interface QuizListEntry extends QuizCatalogueEntry {
  surveyId: string;
  fundingTags?: string[]; // of the programmes that paid for it, for its share image
  hasDetails: boolean; // whether what only the quiz itself says is known: its time, its day, its types and colours
}

// The page of a quiz where only plain text goes: its head, its share image
// and its line of `/llms.txt`. The share image also shows who paid for the quiz.
export interface QuizPageText {
  slug: string;
  name: string;
  description: string;
  fundingTags?: string[];
}

// Where the list of quizzes is: `failed` only with nothing to show instead.
export type QuizCatalogueStatus = "loading" | "ready" | "failed";

export interface QuizCatalogueState {
  status: QuizCatalogueStatus;
  quizzes: QuizListEntry[]; // empty until ready
  retry: () => void;
}

// What a page that lists quizzes gets from its loader: the quizzes it opens
// with, or none when they could not be read.
export interface QuizListPageProps {
  loaderData?: QuizListEntry[] | null;
}

// What the card of a quiz needs and the API cannot say.
export interface QuizCardFacts {
  orientationType?: OrientationType; // the type its card draws; identities by default
  logoUrl?: string;
}
