import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { QuizFilterOption } from "@/constants/quiz-filters";
import type { QuizSpecialTag, QuizTag } from "@/types/quiz-tags";

// The topics a quiz can have, by the id the API stores (lower-case, letters,
// digits and hyphens, at most 32 characters) and the name the app shows, in
// the order the app offers them. The API keeps any tag it is sent and lists
// none, so this is the one list of topics; adding a topic is one entry here
// and its English name. An id is stored with the quizzes and kept in
// addresses, so it never changes; its name may.
export const QUIZ_TAGS = {
  elections: msg`Wybory`,
  politics: msg`Polityka`,
  history: msg`Historia`,
  world: msg`Świat`,
  entertainment: msg`Rozrywka`,
} satisfies Record<string, MessageDescriptor>;

// The special tags: stored in the same list of tags as the topics, but they
// are not topics - the quiz lists offer no filter for them, and each one
// drives a place of the app (featured: the section under the hero of the home
// page). Adding one is one entry here and its English name, and the place it
// drives. The ids share the namespace of QUIZ_TAGS, so none repeats there.
export const QUIZ_SPECIAL_TAGS = {
  featured: msg`Wyróżnione`,
} satisfies Record<string, MessageDescriptor>;

// The tags as options of a filter, in the order of QUIZ_TAGS.
export const QUIZ_TAG_OPTIONS: QuizFilterOption<QuizTag>[] = (
  Object.keys(QUIZ_TAGS) as QuizTag[]
).map((value) => ({ value, label: QUIZ_TAGS[value] }));

// The most tags the API keeps on one quiz (its MAX_SURVEY_TAGS).
export const MAX_QUIZ_TAGS = 10;

// The special tags as options, in the order of QUIZ_SPECIAL_TAGS. The review
// of a quiz offers them after the topics.
export const QUIZ_SPECIAL_TAG_OPTIONS: QuizFilterOption<QuizSpecialTag>[] = (
  Object.keys(QUIZ_SPECIAL_TAGS) as QuizSpecialTag[]
).map((value) => ({ value, label: QUIZ_SPECIAL_TAGS[value] }));
