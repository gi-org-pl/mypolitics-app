import { QUIZ_LANDING_LOGOS } from "@/constants/quiz-landing";

// The logo a quiz's landing page shows in place of its name, whatever the
// letter case of the slug; nothing for a quiz without one.
export const getQuizLogo = (slug: string): string | undefined => {
  const key = slug.toLowerCase();

  return Object.hasOwn(QUIZ_LANDING_LOGOS, key)
    ? QUIZ_LANDING_LOGOS[key]
    : undefined;
};
