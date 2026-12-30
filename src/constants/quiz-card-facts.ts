import eurowyborczyLogo from "@/assets/icons/quiz-logo-eurowyborczy-2024.svg";
import radarLogo from "@/assets/icons/quiz-logo-warszawski-radar-wyborczy.svg";
import wyborczyLogo from "@/assets/icons/quiz-logo-wyborczy-2023.svg";
import type { QuizCardFacts } from "@/types/quiz-catalogue";

// What the API cannot say about a quiz and its card needs, by the slug of
// the quiz. A quiz without an entry - every new one - needs none.
export const QUIZ_CARD_FACTS: Readonly<Record<string, QuizCardFacts>> = {
  // Its candidates are parties in its data.
  prezydencki2025: { orientationType: "party" },
  "eurowyborczy-2024": { logoUrl: eurowyborczyLogo },
  "warszawski-radar-wyborczy": { logoUrl: radarLogo },
  "wyborczy-2023": { logoUrl: wyborczyLogo },
  // Its four orientations are parties in its data.
  "test-na-orientacje-seksualna": { orientationType: "party" },
};
