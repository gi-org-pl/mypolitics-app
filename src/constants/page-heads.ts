import { msg } from "@lingui/core/macro";

import type { PageHead } from "@/types/document";

// The title and description of each page, for search results and link
// previews. A title names the page without the site (" | myPolitics" is added
// after it), except the home page's, which is used as it is. A description is
// 50 to 160 characters long.

export const HOME_HEAD: PageHead = {
  title: msg`myPolitics - quizy polityczne i test poglądów`,
  description: msg`Sprawdź swoje poglądy w darmowych quizach politycznych myPolitics. Poznaj swoją ideologię, najbliższą partię i porównaj wynik ze znajomymi.`,
};

export const LOGIN_HEAD: PageHead = {
  title: msg`Zaloguj się`,
  description: msg`Zaloguj się do myPolitics lub załóż konto, w którym tworzysz własne quizy. Quizy rozwiążesz bez logowania.`,
};

export const NOT_FOUND_HEAD: PageHead = {
  title: msg`Nie znaleziono strony`,
  description: msg`Tej strony nie ma w myPolitics. Wróć na stronę główną i wybierz quiz, który pokaże, jakie masz poglądy polityczne.`,
};

// One entry per quiz that has a page: per slug of `QUIZ_PROJECT_IDS`.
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
