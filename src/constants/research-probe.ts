import type { QuizSpecialTag } from "@/types/quiz-tags";

// The tag of the survey of a study: whichever published quiz carries it is
// the one offered at the end of the others. No quiz is named in the app.
export const RESEARCH_PROBE_TAG: QuizSpecialTag = "research-probe";

// The tag of a quiz the survey of a study is not offered in, such as a long
// version of the same study.
export const NO_RESEARCH_PROBE_TAG: QuizSpecialTag = "no-research-probe";

// How long each request about the survey is waited for. It is asked for while
// the person still answers their quiz, and a late reply means no offer.
export const RESEARCH_PROBE_TIMEOUT_MS = 5000;

// The survey is asked for when this many questions of the quiz are left: late
// enough that a quiz left early asks for nothing, early enough that the reply
// is here at the last question.
export const RESEARCH_PROBE_QUESTIONS_LEFT = 5;

// Whose answers a study takes: people of this age and older.
export const RESEARCH_PROBE_MIN_AGE = 16;

// The survey of a study this browser handed in last, by the identifier of the
// survey: it is not offered again. Neither the result nor the quiz it was
// offered in is written down.
export const RESEARCH_PROBE_HANDED_IN_STORAGE_KEY =
  "mypolitics:research-probe-handed-in";
