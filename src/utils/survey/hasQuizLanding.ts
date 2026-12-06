import { findHomeQuiz } from "@/utils/home/findHomeQuiz";

import { getProjectId } from "./getProjectId";

// Whether a quiz has a landing page in this app: the app knows its project,
// or it is a quiz of the home page (the owner's decision of 2026-12-05, #538).
// A link to it never ends on the not-found page.
export const hasQuizLanding = (slug: string): boolean =>
  getProjectId(slug) !== undefined || findHomeQuiz(slug) !== undefined;
