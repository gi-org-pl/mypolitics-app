import type { QuizDraft } from "@/types/quiz-draft";

import mypoliticsQuiz from "./mypoliticsQuiz.snapshot.json";
import presidentialQuiz from "./presidentialQuiz.snapshot.json";

// The two quizzes live in the API, as the editor imports them: each snapshot
// is what `readProjectFromApi` returned on 2026-12-06 for the project of the
// quiz (`QUIZ_PROJECT_IDS`), unchanged - the API's ids, the import's source
// and time, every question, orientation, axis and module. They show the
// editor content of the real size: the identity quiz has 102 questions, 58
// orientations, 18 axes and 5 modules; the presidential one 77 questions, 23
// orientations, no axes and 4 modules, and its last question matches no
// orientation. To take a new snapshot, run the same import and write its
// draft over the file.

// Each call returns a copy, so a test can change it freely.
export const createMypoliticsQuizSnapshot = (): QuizDraft =>
  structuredClone(mypoliticsQuiz) as QuizDraft;

export const createPresidentialQuizSnapshot = (): QuizDraft =>
  structuredClone(presidentialQuiz) as QuizDraft;

// The question of the presidential quiz that matches no orientation: who the
// taker plans to vote for, with one answer per candidate.
export const PRESIDENTIAL_UNMATCHED_QUESTION_ID =
  "aa71f199-1c6d-4fe3-984a-c0ea4ac5180f";
