import { QUIZ_TRANSITION_NAME_PREFIX } from "@/constants/page-transition";

// The name the picture of a quiz has while it grows into the band of its
// landing page, or back. A name has to be a CSS identifier: the prefix keeps
// one that starts with a digit valid, and every character an identifier
// cannot hold becomes "-". Slugs differ by letters and digits, so two quizzes
// do not meet under one name.
export const toQuizTransitionName = (slug: string): string =>
  `${QUIZ_TRANSITION_NAME_PREFIX}${slug.toLowerCase().replaceAll(/[^a-z0-9_-]/g, "-")}`;
