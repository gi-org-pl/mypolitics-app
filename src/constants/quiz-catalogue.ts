import { msg } from "@lingui/core/macro";

import eurowyborczyLogo from "@/assets/icons/quiz-logo-eurowyborczy-2024.svg";
import radarLogo from "@/assets/icons/quiz-logo-warszawski-radar-wyborczy.svg";
import wyborczyLogo from "@/assets/icons/quiz-logo-wyborczy-2023.svg";
import { QUIZ_CATALOGUE_DATA } from "@/constants/quiz-catalogue-data";
import type {
  QuizCatalogueData,
  QuizCatalogueEntry,
} from "@/types/quiz-catalogue";

type QuizCatalogueOwn = Omit<QuizCatalogueEntry, keyof QuizCatalogueData> &
  Partial<QuizCatalogueData>;

// What only the app knows about each quiz of the lists: its name, the title
// logo, the category of the tabs, its tags (QUIZ_TAGS), and the facts its
// data does not hold - the takers of the quizzes that are not in the API yet
// are the numbers the home page has shown for them, and the presidential
// quiz's orientations are its candidates. The rest is read from each quiz
// (quiz-catalogue-data.ts).
const QUIZ_CATALOGUE_OWN: QuizCatalogueOwn[] = [
  {
    slug: "prezydencki2025",
    name: msg`Quiz Prezydencki 2025`,
    description: msg`Głosuj świadomie. Poznaj najbliższego sobie kandydata na prezydenta w 2025!`,
    category: "electoral",
    tags: ["elections"],
    resultKinds: ["candidate"],
  },
  {
    slug: "mypolitics",
    name: msg`Quiz Tożsamościowy`,
    description: msg`Najbardziej zaawansowany test poglądów politycznych. Poznaj swoją tożsamość, najbliższą ideologię, partię i porównaj ze znajomymi!`,
    category: "social",
    tags: ["economy", "society", "worldview"],
  },
  {
    slug: "eurowyborczy-2024",
    name: msg`Eurowyborczy 2024`,
    logoUrl: eurowyborczyLogo,
    category: "electoral",
    tags: ["elections", "european-union"],
    takers: 40_000,
  },
  {
    slug: "warszawski-radar-wyborczy",
    name: msg`Warszawski Radar Wyborczy`,
    logoUrl: radarLogo,
    category: "electoral",
    tags: ["elections", "local-government"],
    takers: 40_000,
  },
  {
    slug: "wyborczy-2023",
    name: msg`Wyborczy 2023`,
    logoUrl: wyborczyLogo,
    category: "electoral",
    tags: ["elections"],
    takers: 40_000,
  },
  {
    slug: "filozoficzny",
    name: msg`Filozoficzny`,
    category: "social",
    tags: ["philosophy"],
    takers: 30_000,
  },
  {
    slug: "polskie-lata-90",
    name: msg`Polskie Lata 90.`,
    description: msg`Wróć do czasów transformacji! Sprawdź, do której partii lat 90. byłoby Ci najbliżej.`,
    category: "social",
    tags: ["history"],
    takers: 25_000,
  },
  {
    slug: "kraje-starozytne",
    name: msg`Kraje starożytne`,
    category: "social",
    tags: ["history", "entertainment"],
    takers: 20_000,
  },
  {
    slug: "preferencje-muzyczne",
    name: msg`Test preferencji muzycznych`,
    category: "social",
    tags: ["culture", "entertainment"],
    takers: 15_000,
  },
  {
    slug: "600-pytan",
    name: msg`600+ pytań`,
    category: "social",
    tags: ["economy", "society", "worldview"],
    takers: 10_000,
  },
  {
    slug: "2137values",
    name: msg`2137values`,
    category: "social",
    tags: ["economy", "society", "worldview"],
  },
  {
    slug: "polityka-usa",
    name: msg`Polityka USA`,
    category: "social",
    tags: ["world", "economy", "society"],
  },
  {
    slug: "test-meskosci",
    name: msg`Test męskości`,
    category: "social",
    tags: ["society", "entertainment"],
  },
  {
    slug: "orientacja-seksualna",
    name: msg`Orientacja seksualna`,
    category: "social",
    tags: ["society", "entertainment"],
    takers: 12_000,
  },
];

// Every quiz the app lists, in no particular order: sortQuizzes orders them.
export const QUIZ_CATALOGUE: QuizCatalogueEntry[] = QUIZ_CATALOGUE_OWN.map(
  (own) => ({ ...QUIZ_CATALOGUE_DATA[own.slug], ...own }),
);
