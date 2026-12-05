// The parameter of an address that carries a comparison link: on a result,
// the people compared with it; on a quiz, the comparison to join once it is
// finished. Kept here, with the addresses: the configuration of the build
// reads this file, and it must not pull in the macros of the translations.
export const COMPARISON_LINK_PARAM = "porownaj";

export const PATHS = {
  generacjaInnowacja: "https://gi.org.pl",
  terms: "/terms",
  privacy: "/privacy",
  // How the data of a person is processed: a page of its own, as in the
  // legacy app.
  gdpr: "/gdpr",
  about: "/about",
  home: "/",
  // The sign-in page; next is the page to go to once signed in.
  signIn: (next?: string) =>
    next ? `/login?next=${encodeURIComponent(next)}` : "/login",
  quizzes: "/quizzes",
  // A quiz; comparison is a comparison link to join once the quiz is finished.
  quiz: (slug: string, comparison?: string) =>
    comparison
      ? `/quizzes/${encodeURIComponent(slug)}?${COMPARISON_LINK_PARAM}=${encodeURIComponent(comparison)}`
      : `/quizzes/${encodeURIComponent(slug)}`,
  // A result; comparison is a comparison link of the people compared with it.
  result: (resultId: string, comparison?: string) =>
    comparison
      ? `/results/${encodeURIComponent(resultId)}?${COMPARISON_LINK_PARAM}=${encodeURIComponent(comparison)}`
      : `/results/${encodeURIComponent(resultId)}`,
  debates: "/debates",
  polls: "https://polls.mypolitics.pl", // external
  whitepaperPDF: "https://mypolitics.pl/static/whitepaper.pdf", // external
} as const;
