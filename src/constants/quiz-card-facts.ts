import eurowyborczyLogo from "@/assets/icons/quiz-logo-eurowyborczy-2024.svg";
import radarLogo from "@/assets/icons/quiz-logo-warszawski-radar-wyborczy.svg";
import wyborczyLogo from "@/assets/icons/quiz-logo-wyborczy-2023.svg";
import type { QuizCardFacts } from "@/types/quiz-catalogue";

// What the API cannot say about a quiz and its card needs, by the slug of
// the quiz. A quiz without an entry - every new one - needs none.
export const QUIZ_CARD_FACTS: Readonly<Record<string, QuizCardFacts>> = {
  // Its candidates are parties in its data.
  prezydencki2025: { orientationType: "party", resultKinds: ["candidate"] },
  "test-polityczny-lat-90": { earlierTakers: 25_000 },
  "eurowyborczy-2024": { logoUrl: eurowyborczyLogo, earlierTakers: 40_000 },
  "warszawski-radar-wyborczy": { logoUrl: radarLogo, earlierTakers: 40_000 },
  "wyborczy-2023": { logoUrl: wyborczyLogo, earlierTakers: 40_000 },
  "test-filozoficzny": { earlierTakers: 30_000 },
  "kraje-starozytne": { earlierTakers: 20_000 },
  "preferencje-muzyczne": { earlierTakers: 15_000 },
  "600-pytan": { earlierTakers: 10_000 },
  // Its four orientations are parties in its data.
  "test-na-orientacje-seksualna": {
    orientationType: "party",
    earlierTakers: 12_000,
  },
};
