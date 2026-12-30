import type { MessageDescriptor } from "@lingui/core";

import type { OrientationIconId } from "@/constants/orientation-icon/orientationIcons";
import type { PageHead } from "@/types/document";

// One orientation of an example quiz as the landing pages write it: a
// readable id, the kind of the editor's table, its name, colour and its icon.
export interface LandingQuizOrientation {
  id: string;
  kind: "identity" | "pole" | "idea";
  name: string;
  color: string;
  icon: OrientationIconId; // an icon of the app's set
}

// One scale question: the orientations the agreeing answers feed and the
// ones the disagreeing answers feed.
export interface LandingQuizQuestion {
  text: string;
  agree: string[];
  disagree: string[];
}

// A regular axis between two poles.
export interface LandingQuizAxis {
  id: string;
  name: string;
  start: string;
  end: string;
}

// An example quiz of a landing page, in the shape an AI assistant is asked
// to write: the cards read its title and orientations; a quiz with
// questions also gets its example results and can be made in the ways
// section.
export interface LandingQuizSpec {
  slug: string; // seeds its picture; no quiz is published at this address
  title: string;
  useCase: MessageDescriptor; // the line of its card
  questionCount?: number; // the card's count for a quiz written without its questions
  orientations: LandingQuizOrientation[];
  questions?: LandingQuizQuestion[];
  axes?: LandingQuizAxis[];
}

// A persona's page: what changes between the landing pages of the editor.
export interface EditorLandingPersona {
  id: string;
  path: string;
  head: PageHead; // the title and description of the page's head
  title: MessageDescriptor; // the hero's heading
  lead: MessageDescriptor; // its first, bold sentence
  text: MessageDescriptor; // the rest of the paragraph
  examplesHeading: MessageDescriptor;
  resultHeading: MessageDescriptor;
  quizzes: LandingQuizSpec[]; // the first one has questions: the results and the ways section show it
  report: MessageDescriptor; // who the report of the collected results is prepared for
  reportQuiz?: string; // the slug of the example quiz, written whole, the sample report is about; none: the first
  faq: { question: MessageDescriptor; answer: MessageDescriptor }[];
  closing: MessageDescriptor; // the line of the closing band
  contactHeading?: MessageDescriptor; // the question of the contact block; none: no block
  hasGuide?: boolean; // the teaser of the educational guide
}
