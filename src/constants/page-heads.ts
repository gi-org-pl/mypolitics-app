import { msg } from "@lingui/core/macro";

import type { PageHead } from "@/types/document";

// The title and description of the landing page of each quiz, for search
// results and link previews. A title names the page without the site
// (" | myPolitics" is added after it); a description is 50 to 160 characters
// long. One entry per quiz that has a page: per slug of the API's quizzes in
// `QUIZ_PROJECT_IDS`; a quiz without an entry gets the generic head of
// `QUIZ_HEAD_FALLBACK`.
export const QUIZ_HEADS: Record<string, PageHead> = {
  mypolitics: {
    title: msg`Test poglądów politycznych`,
    description: msg`Najbardziej zaawansowany test poglądów politycznych. Poznaj swoją tożsamość, najbliższą ideologię i partię, a wynik porównaj ze znajomymi.`,
  },
  prezydencki2025: {
    title: msg`Quiz prezydencki 2025`,
    description: msg`Sprawdź, który kandydat w wyborach prezydenckich 2025 ma poglądy najbliższe Twoim, i porównaj z nimi swoje odpowiedzi.`,
  },
};

// The head of a quiz the app knows but has no entry for (a mocked quiz on
// the dev site).
export const QUIZ_HEAD_FALLBACK: PageHead = {
  title: msg`Quiz myPolitics`,
  description: msg`Rozwiąż quiz myPolitics: odpowiedz na pytania, zobacz swój wynik od razu, bez rejestracji, i porównaj się ze znajomymi.`,
};
