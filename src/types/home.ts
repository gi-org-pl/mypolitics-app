import type { MessageDescriptor } from "@lingui/core";

export type QuizCategory = "electoral" | "social";

// A quiz as the home page lists it. Its texts are message descriptors: the
// component that shows them translates them. The description may mark its
// lead with the tag <0>…</0>, which is rendered bold.
export interface HomeQuiz {
  id: string;
  name: MessageDescriptor;
  categories: QuizCategory[];
  logoUrl?: string;
  backgroundUrl?: string;
  badge?: MessageDescriptor;
  description?: MessageDescriptor;
  tags: MessageDescriptor[];
}

// A feature of the platform. The description may wrap the words that lead to
// `linkUrl` in the tag <0>…</0>.
export interface HomeFeature {
  title: MessageDescriptor;
  description: MessageDescriptor;
  linkUrl?: string;
}

// What a publication about myPolitics is: a written article or a video.
export type HomePressKind = "article" | "video";

// A publication about myPolitics, as the "Piszą o nas" section of the home
// page lists it. The outlet and the headline are proper text, as the outlet
// published them: they are not translated. `date` is the ISO date of the
// publication (YYYY-MM-DD). The highlighted ones are the cards the section
// shows before "Wszystkie publikacje". An outlet without an official logo
// file has no `logoUrl`: its name under the headline is enough.
export interface HomePressEntry {
  outlet: string;
  logoUrl?: string;
  headline: string;
  date: string;
  url: string;
  kind: HomePressKind;
  isHighlighted?: boolean;
}
