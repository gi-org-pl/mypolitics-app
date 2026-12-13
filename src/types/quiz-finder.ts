import type { MessageDescriptor } from "@lingui/core";

import type { QuizResultKind } from "@/types/quiz-catalogue";
import type { QuizLength, QuizOptionIcon } from "@/types/quiz-filters";
import type { QuizTag } from "@/types/quiz-tags";

// What an answer of the quiz finder asks of a quiz: a topic, a kind of
// result or a length. A new kind of criterion is one member here and one
// case in getQuizFinderMatch.
export type QuizFinderCriterion =
  | { kind: "tag"; value: QuizTag }
  | { kind: "result"; value: QuizResultKind }
  | { kind: "length"; value: QuizLength };

// One answer of a question of the finder. Its id is kept in the address, so
// it holds only lower-case letters, digits and hyphens and never changes.
export interface QuizFinderAnswer {
  id: string;
  label: MessageDescriptor;
  icon: QuizOptionIcon; // what it stands for, drawn on its button
  criterion?: QuizFinderCriterion; // absent: the answer asks nothing of a quiz (QUIZ_FINDER_ANY_ANSWER)
}

// One question of the finder: its text, its short name for the summary of
// the answers, how much it weighs against the others and its answers in the
// order they are drawn.
export interface QuizFinderQuestion {
  id: string;
  name: MessageDescriptor;
  text: MessageDescriptor;
  weight: number;
  answers: QuizFinderAnswer[];
}
