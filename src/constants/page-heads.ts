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

// Every quiz of the site in one list, with its search and filters.
export const QUIZ_LIST_HEAD: PageHead = {
  title: msg`Wszystkie quizy`,
  description: msg`Wszystkie quizy myPolitics w jednym miejscu: wyborcze i społecznościowe. Wyszukaj quiz, wybierz, czego chcesz się dowiedzieć i ile masz czasu.`,
};

export const LOGIN_HEAD: PageHead = {
  title: msg`Zaloguj się`,
  description: msg`Zaloguj się do myPolitics lub załóż konto, w którym tworzysz własne quizy. Quizy rozwiążesz bez logowania.`,
};

export const SIGN_UP_HEAD: PageHead = {
  title: msg`Załóż konto`,
  description: msg`Załóż konto w myPolitics, żeby tworzyć własne quizy. Quizy rozwiążesz bez konta.`,
};

export const PASSWORD_RESET_HEAD: PageHead = {
  title: msg`Nowe hasło`,
  description: msg`Nie pamiętasz hasła do myPolitics? Wyślemy link, którym ustawisz nowe hasło do swojego konta.`,
};

export const VERIFY_EMAIL_HEAD: PageHead = {
  title: msg`Potwierdź adres e-mail`,
  description: msg`Potwierdź adres e-mail swojego konta w myPolitics i ustaw hasło, którym będziesz się logować.`,
};

export const MY_QUIZZES_HEAD: PageHead = {
  title: msg`Moje quizy`,
  description: msg`Twoje quizy w jednym miejscu: szkice z tej przeglądarki i quizy z konta, z ich stanem - do poprawy, czekające na sprawdzenie i opublikowane.`,
};

// The pages of the quiz editor: the start of a new quiz, a draft and a try of
// it. None of them names the draft, whose name is the author's own business.
export const EDITOR_NEW_HEAD: PageHead = {
  title: msg`Nowy quiz`,
  description: msg`Zacznij nowy quiz w edytorze myPolitics: od pustego szkicu, z pomocą AI albo z pliku.`,
};

export const EDITOR_DRAFT_HEAD: PageHead = {
  title: msg`Edycja quizu`,
  description: msg`Szkic quizu w edytorze myPolitics: podstawy, wyniki, pytania i wysłanie do sprawdzenia.`,
};

export const EDITOR_TRY_HEAD: PageHead = {
  title: msg`Wypróbuj quiz`,
  description: msg`Szkic quizu tak, jak zobaczy go osoba, która go rozwiązuje: pytania i ekran wyniku, bez publikacji.`,
};

export const ADMIN_HEAD: PageHead = {
  title: msg`Moderacja`,
  description: msg`Panel administratorów myPolitics: sprawdzanie quizów przed publikacją i konta osób, które je tworzą.`,
};

export const ACCOUNT_HEAD: PageHead = {
  title: msg`Twoje konto`,
  description: msg`Twoje konto w myPolitics: jak się logujesz, imię i język wiadomości, Twoje quizy i zaakceptowany Regulamin.`,
};

// The educational section: its landing, the guide and the survey.
export const EDU_HEAD: PageHead = {
  title: msg`Quizy edukacyjne`,
  description: msg`Quizy obywatelskie myPolitics, które uczą przez zabawę - na lekcję WOS, do samorządu uczniowskiego i dla siebie. Z poradnikiem i scenariuszami lekcji.`,
};

// The landing pages of the quiz editor: the general one and one for each
// kind of author.
export const EDITOR_LANDING_HEAD: PageHead = {
  title: msg`Stwórz własny quiz`,
  description: msg`Opisz pomysł, a AI ułoży pytania i wyniki quizu obywatelskiego. Dla nauczycieli, rad młodzieżowych, organizacji i twórców. Bezpłatnie.`,
};

export const EDITOR_LANDING_ORGANISATIONS_HEAD: PageHead = {
  title: msg`Quiz dla organizacji`,
  description: msg`Quiz o sprawie Waszej organizacji: na kampanię, rekrutację wolontariuszy albo warsztat. Pierwszą wersję napisze AI. Bezpłatnie na myPolitics.`,
};

export const EDITOR_LANDING_CREATORS_HEAD: PageHead = {
  title: msg`Quiz dla twórców`,
  description: msg`Zrób quiz dla swoich widzów i czytelników. Edytor, liczenie wyników i strona wyniku są na myPolitics, a pierwszą wersję napisze AI.`,
};

export const EDITOR_LANDING_YOUTH_COUNCILS_HEAD: PageHead = {
  title: msg`Quiz dla rady młodzieżowej`,
  description: msg`Quiz przed konsultacjami w gminie, wyborami do rady albo głosowaniem nad budżetem dla młodych. Pierwszą wersję napisze AI. Bezpłatnie.`,
};

export const EDITOR_LANDING_TEACHERS_HEAD: PageHead = {
  title: msg`Quiz na lekcję`,
  description: msg`Podaj temat lekcji, a AI ułoży quiz, który uczniowie zrobią na telefonach. Bez zakładania kont, z poradnikiem myPolitics Edu. Bezpłatnie.`,
};

export const EDU_GUIDE_HEAD: PageHead = {
  title: msg`Poradnik dla nauczyciela WOS i organizacji`,
  description: msg`Jak przeprowadzić quiz myPolitics na lekcji lub w organizacji i jak omówić wyniki. Scenariusze lekcji i karty pracy do pobrania.`,
};

export const EDU_SURVEY_HEAD: PageHead = {
  title: msg`Demokracja Młodych 2027`,
  description: msg`Badanie postaw obywatelskich osób w wieku 15-29 lat: jak młodzi widzą demokrację i swój udział w niej. Anonimowo, raport w 2027.`,
};

export const NOT_FOUND_HEAD: PageHead = {
  title: msg`Nie znaleziono strony`,
  description: msg`Tej strony nie ma w myPolitics. Wróć na stronę główną i wybierz quiz, który pokaże, jakie masz poglądy polityczne.`,
};

// A result: the head names the quiz, never the result, and is used as it is
// (it names the site). It is also the head of the empty shell of the app,
// which is what a crawler gets for the address of a result.
export const RESULT_HEAD: PageHead = {
  title: msg`Mój wynik w quizie myPolitics`,
  description: msg`Zobacz mój wynik w quizie myPolitics i sprawdź, jakie poglądy polityczne masz Ty: ideologię, najbliższą partię i porównanie ze znajomymi.`,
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
