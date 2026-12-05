import eurowyborczyLogo from "@/assets/icons/quiz-logo-eurowyborczy-2024.svg";
import radarLogo from "@/assets/icons/quiz-logo-warszawski-radar-wyborczy.svg";
import wyborczyLogo from "@/assets/icons/quiz-logo-wyborczy-2023.svg";

// The column every section of the landing page of a quiz is laid out in: at
// most 1200 px wide and centred, with 16 px at the sides on a phone and 32 px
// from the tablet up. The bands themselves run the full width of the page.
export const QUIZ_LANDING_CONTAINER_CLASS_NAME =
  "relative mx-auto box-content max-w-300 px-4 md:px-8";

// The quizzes whose landing page shows their logo, in white, in place of
// their name, by slug.
export const QUIZ_LANDING_LOGOS: Record<string, string> = {
  "wyborczy-2023": wyborczyLogo,
  "eurowyborczy-2024": eurowyborczyLogo,
  "warszawski-radar-wyborczy": radarLogo,
};
