// The parameter of an address that carries a comparison link: on a result,
// the people compared with it; on the questionnaire of a quiz, the comparison
// to join once it is finished. Kept here, with the addresses: the
// configuration of the build reads this file, and it must not pull in the
// macros of the translations.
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
  // The landing page of a quiz: what it is and what a taker gets from it.
  quiz: (slug: string) => `/quizzes/${encodeURIComponent(slug)}`,
  // The questionnaire of a quiz, opened from its landing page; comparison is
  // a comparison link to join once the quiz is finished.
  survey: (slug: string, comparison?: string) =>
    comparison
      ? `/surveys/${encodeURIComponent(slug)}?${COMPARISON_LINK_PARAM}=${encodeURIComponent(comparison)}`
      : `/surveys/${encodeURIComponent(slug)}`,
  // The image of the link preview of a quiz, written when the app is built.
  quizShareImage: (slug: string) =>
    `/quizzes/${encodeURIComponent(slug)}/share.png`,
  // A result; comparison is a comparison link of the people compared with it.
  result: (resultId: string, comparison?: string) =>
    comparison
      ? `/results/${encodeURIComponent(resultId)}?${COMPARISON_LINK_PARAM}=${encodeURIComponent(comparison)}`
      : `/results/${encodeURIComponent(resultId)}`,
  // The quiz editor: the author's quizzes, a new one, a draft (with the tab
  // open in it) and "Wypróbuj" of a draft.
  editor: "/editor",
  editorNew: "/editor/new",
  editorDraft: (draftId: string, tab?: string) =>
    `/editor/${encodeURIComponent(draftId)}${tab ? `?tab=${encodeURIComponent(tab)}` : ""}`,
  editorTry: (draftId: string, tab?: string) =>
    `/editor/${encodeURIComponent(draftId)}/try${tab ? `?tab=${encodeURIComponent(tab)}` : ""}`,
  // The moderation panel of the admins: the quizzes to review and the
  // accounts. A status of the quiz list is kept in the address.
  admin: "/admin",
  adminQuizzes: (status?: string) =>
    status
      ? `/admin/quizzes?status=${encodeURIComponent(status)}`
      : "/admin/quizzes",
  adminQuiz: (surveyId: string) =>
    `/admin/quizzes/${encodeURIComponent(surveyId)}`,
  adminAccounts: "/admin/accounts",
  adminAccount: (accountId: string) =>
    `/admin/accounts/${encodeURIComponent(accountId)}`,
  debates: "/debates",
  polls: "https://polls.mypolitics.pl", // external
  whitepaperPDF: "https://mypolitics.pl/static/whitepaper.pdf", // external
} as const;
