import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import {
  QUIZ_OPTION_COLORS,
  type QuizIconOption,
} from "@/constants/quiz-filters";
import type { QuizOptionIcon } from "@/types/quiz-filters";
import type { QuizSpecialTag, QuizTag } from "@/types/quiz-tags";

// The topics a quiz can have, by the id the API stores (lower-case, letters,
// digits and hyphens, at most 32 characters), with the name the app shows and
// its picture - an icon of the orientations' set on a disc of a colour - in
// the order the app offers them. The API keeps any tag it is sent and lists
// none, so this is the one list of topics; adding a topic is one entry here,
// with its icon, and its English name. An id is stored with the quizzes and
// kept in addresses, so it never changes; its name and icon may.
export const QUIZ_TAGS = {
  elections: {
    label: msg`Wybory`,
    icon: {
      kind: "set",
      id: "fa-check-to-slot",
      color: QUIZ_OPTION_COLORS.blue,
    },
  },
  politics: {
    label: msg`Polityka`,
    icon: {
      kind: "set",
      id: "fa-landmark-dome",
      color: QUIZ_OPTION_COLORS.red,
    },
  },
  history: {
    label: msg`Historia`,
    icon: { kind: "set", id: "fa-scroll", color: QUIZ_OPTION_COLORS.orange },
  },
  world: {
    label: msg`Świat`,
    icon: {
      kind: "set",
      id: "fa-earth-europe",
      color: QUIZ_OPTION_COLORS.turquoise,
    },
  },
  entertainment: {
    label: msg`Rozrywka`,
    icon: {
      kind: "set",
      id: "fa-puzzle-piece",
      color: QUIZ_OPTION_COLORS.purple,
    },
  },
} satisfies Record<string, { label: MessageDescriptor; icon: QuizOptionIcon }>;

// The special tags: stored in the same list of tags as the topics, but they
// are not topics - the quiz lists offer no filter for them, and each one
// drives a place of the app (featured: the section under the hero of the home
// page; hero: the quiz the hero of the home page shows, one at a time;
// listing: the quizzes the lists of the app show; edu-programme and
// edu-partner: the two groups of quizzes of the educational section, the
// programme's own and its partners'; research-probe: the survey of a study
// offered at the end of every other quiz, which puts a quiz on no list;
// no-research-probe: a quiz with no such offer at its end, which puts it on no
// list either). Each has a name and a picture drawn as a topic's is, which the
// moderation panel shows it by.
// Adding one is one entry here, its English name, and the place it drives.
// The ids share the namespace of QUIZ_TAGS, so none repeats there.
export const QUIZ_SPECIAL_TAGS = {
  featured: {
    label: msg`Wyróżnione`,
    icon: { kind: "set", id: "fa-star", color: QUIZ_OPTION_COLORS.orange },
  },
  hero: {
    label: msg`Główny quiz`,
    icon: { kind: "set", id: "fa-crown", color: QUIZ_OPTION_COLORS.darkBlue },
  },
  listing: {
    label: msg`Na liście`,
    icon: {
      kind: "set",
      id: "fa-clipboard-list",
      color: QUIZ_OPTION_COLORS.green,
    },
  },
  "edu-programme": {
    label: msg`Quiz edukacyjny`,
    icon: { kind: "set", id: "fa-book-open", color: QUIZ_OPTION_COLORS.blue },
  },
  "edu-partner": {
    label: msg`Quiz partnera`,
    icon: {
      kind: "set",
      id: "fa-handshake",
      color: QUIZ_OPTION_COLORS.purple,
    },
  },
  "research-probe": {
    label: msg`Sonda badawcza`,
    icon: {
      kind: "set",
      id: "fa-chart-pie",
      color: QUIZ_OPTION_COLORS.turquoise,
    },
  },
  "no-research-probe": {
    label: msg`Bez sondy badawczej`,
    icon: { kind: "set", id: "fa-ban", color: QUIZ_OPTION_COLORS.red },
  },
} satisfies Record<string, { label: MessageDescriptor; icon: QuizOptionIcon }>;

// How every funding tag begins (`QUIZ_FUNDING_TAGS`): kept here, so that a list
// of quizzes can tell one without the files of the markings.
export const QUIZ_FUNDING_TAG_PREFIX = "funding-";

// The tags as options of a filter, in the order of QUIZ_TAGS.
export const QUIZ_TAG_OPTIONS: QuizIconOption<QuizTag>[] = (
  Object.keys(QUIZ_TAGS) as QuizTag[]
).map((value) => ({ value, ...QUIZ_TAGS[value] }));

// The most tags the API keeps on one quiz (its MAX_SURVEY_TAGS).
export const MAX_QUIZ_TAGS = 10;

// The special tags as options, in the order of QUIZ_SPECIAL_TAGS. The review
// of a quiz offers them after the topics.
export const QUIZ_SPECIAL_TAG_OPTIONS: QuizIconOption<QuizSpecialTag>[] = (
  Object.keys(QUIZ_SPECIAL_TAGS) as QuizSpecialTag[]
).map((value) => ({ value, ...QUIZ_SPECIAL_TAGS[value] }));
