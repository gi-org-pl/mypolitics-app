import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { QuizFilterOption } from "@/constants/quiz-filters";
import type { QuizTag } from "@/types/quiz-tags";

// The tags a quiz can have, by the id the API stores (lower-case, letters,
// digits and hyphens, at most 32 characters) and the name the app shows, in
// the order the app offers them: the civic topics first. The API keeps any
// tag it is sent and lists none, so this is the one list of tags; adding a
// tag is one entry here and its English name. An id is stored with the
// quizzes and kept in addresses, so it never changes; its name may.
export const QUIZ_TAGS = {
  elections: msg`Wybory`,
  "european-union": msg`Unia Europejska`,
  "local-government": msg`Samorząd`,
  economy: msg`Gospodarka`,
  society: msg`Społeczeństwo`,
  worldview: msg`Światopogląd`,
  ecology: msg`Ekologia`,
  education: msg`Edukacja`,
  world: msg`Świat`,
  history: msg`Historia`,
  philosophy: msg`Filozofia`,
  culture: msg`Kultura`,
  entertainment: msg`Rozrywka`,
} satisfies Record<string, MessageDescriptor>;

// The tags as options of a filter, in the order of QUIZ_TAGS.
export const QUIZ_TAG_OPTIONS: QuizFilterOption<QuizTag>[] = (
  Object.keys(QUIZ_TAGS) as QuizTag[]
).map((value) => ({ value, label: QUIZ_TAGS[value] }));

// The most tags the API keeps on one quiz (its MAX_SURVEY_TAGS).
export const MAX_QUIZ_TAGS = 10;
