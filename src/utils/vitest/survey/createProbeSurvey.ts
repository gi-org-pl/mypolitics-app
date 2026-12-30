import { RESEARCH_PROBE_TAG } from "@/constants/research-probe";
import type { Survey } from "@/types/survey";

import { createSurvey } from "./createSurvey";
import { createSurveyQuestion } from "./createSurveyQuestion";

const SCALE = ["Tak", "Nie"];

// A survey of a study for tests and stories: three made-up questions with no
// categories, so nothing is asked before them. The study does not exist. The
// answers are `p1-a1`, `p1-a2` and so on.
export const createProbeSurvey = (overrides: Partial<Survey> = {}): Survey =>
  createSurvey({
    id: "probe",
    name: "Przykładowe badanie",
    description:
      "Sprawdzamy, jak ludzie widzą swoją okolicę i czy czują, że mają na nią wpływ.",
    averageFinishTime: 1,
    tags: [RESEARCH_PROBE_TAG],
    categories: [],
    questions: [
      createSurveyQuestion("p1", SCALE, {
        text: "Mam wpływ na to, co dzieje się w mojej okolicy.",
      }),
      createSurveyQuestion("p2", SCALE, {
        text: "W mojej okolicy łatwo znaleźć miejsce na spotkanie.",
      }),
      createSurveyQuestion("p3", SCALE, {
        text: "Chętnie pomagam ludziom, którzy mieszkają obok mnie.",
      }),
    ],
    ...overrides,
  });
