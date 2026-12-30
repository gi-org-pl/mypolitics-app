import type { QuizSpecialTag } from "@/types/quiz-tags";

// The tag of the survey of a study: whichever published quiz carries it is
// the one offered at the end of the others. No quiz is named in the app.
export const RESEARCH_PROBE_TAG: QuizSpecialTag = "research-probe";

// How long each request about the survey is waited for. It is asked for while
// the person still answers their quiz, and a late reply means no offer.
export const RESEARCH_PROBE_TIMEOUT_MS = 5000;
