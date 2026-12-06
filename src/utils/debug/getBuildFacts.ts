import { DEFAULT_API_URL } from "@/constants/api";
import { RESULT_LINK_URL } from "@/constants/survey";
import type { BuildFact } from "@/types/debug";
import { toTrimmedText } from "@/utils/text/toTrimmedText";
import { toWebAddress } from "@/utils/url/toWebAddress";

// What the build the app runs from was given, as far as anyone can read it
// from the scripts anyway: its mode, the address of the API, and whether the
// quiz mocks are on and the optional endpoints are configured - only whether,
// never their addresses.
export const getBuildFacts = (): BuildFact[] => [
  { id: "mode", value: import.meta.env.MODE },
  {
    id: "api",
    value: toTrimmedText(import.meta.env.VITE_API_URL) ?? DEFAULT_API_URL,
  },
  { id: "quizMocks", value: import.meta.env.VITE_QUIZ_MOCKS === "true" },
  { id: "resultLink", value: RESULT_LINK_URL !== undefined },
  {
    id: "answerCounts",
    value: toWebAddress(import.meta.env.VITE_ANSWER_COUNTS_URL) !== undefined,
  },
];
